#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
即梦 AI 绘画 - Flask 后端
提供图片生成 API
"""
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import sys
import os
import uuid
import threading
import queue
from datetime import datetime

app = Flask(__name__)
CORS(app)  # 允许跨域请求

# 任务队列
task_queue = queue.Queue()
# 当前正在处理的任务
current_task = None
# 已完成的任务
completed_tasks = {}
# 队列锁
queue_lock = threading.Lock()

# 添加即梦 skill 路径
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '.trae', 'skills', 'jimeng-ai-46'))

def process_queue():
    """后台处理队列中的任务"""
    global current_task
    
    while True:
        try:
            # 从队列获取任务
            task = task_queue.get()
            
            with queue_lock:
                current_task = task
            
            task_id = task['task_id']
            prompt = task['prompt']
            image_urls = task['image_urls']
            output_file = task['output_file']
            output_dir = task['output_dir']
            
            print(f"\n{'='*60}")
            print(f"🎨 开始处理任务：{task_id}")
            print(f"{'='*60}\n")
            
            try:
                # 导入即梦 skill
                from jimeng_skill import image_to_image
                
                # 调用即梦 API 生成图片
                print("⏳ 正在生成图片，请稍候...")
                result = image_to_image(
                    prompt=prompt,
                    image_urls=image_urls,
                    output_filename=output_file,
                    scale=18,
                    output_dir=output_dir
                )
                
                if result and len(result) > 0:
                    image_path = result[0]
                    print(f"✅ 图片生成成功：{image_path}")
                    
                    with queue_lock:
                        completed_tasks[task_id] = {
                            'status': 'completed',
                            'imageUrl': f'/output/{task["task_id"]}.jpg',
                            'completed_at': datetime.now().isoformat()
                        }
                else:
                    raise Exception("即梦 API 返回空结果")
                    
            except Exception as e:
                print(f"❌ 生成失败：{str(e)}")
                with queue_lock:
                    completed_tasks[task_id] = {
                        'status': 'failed',
                        'error': str(e),
                        'completed_at': datetime.now().isoformat()
                    }
            
            # 标记任务完成
            task_queue.task_done()
            
            with queue_lock:
                current_task = None
                
        except Exception as e:
            print(f"队列处理错误：{str(e)}")

# 启动后台队列处理线程
queue_thread = threading.Thread(target=process_queue, daemon=True)
queue_thread.start()

@app.route('/api/generate', methods=['POST'])
def generate():
    """生成图片 API - 添加到队列"""
    data = request.json
    prompt = data.get('prompt', '')
    image_urls = data.get('imageUrls', [])
    
    if not prompt or not image_urls:
        return jsonify({
            'success': False,
            'error': '缺少提示词或图片 URL'
        }), 400
    
    # 使用生成时间命名（格式：YYYYMMDD_HHMMSS）
    from datetime import datetime
    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    task_id = timestamp
    output_file = f'{timestamp}.jpg'
    
    # 确保 output 目录存在（绝对路径）
    output_dir = os.path.join(os.path.dirname(__file__), 'output')
    os.makedirs(output_dir, exist_ok=True)
    
    # 添加到队列
    task = {
        'task_id': task_id,
        'prompt': prompt,
        'image_urls': image_urls,
        'output_file': output_file,
        'output_dir': output_dir,
        'created_at': datetime.now().isoformat()
    }
    
    task_queue.put(task)
    
    # 获取队列位置
    queue_position = list(task_queue.queue).index(task) + 1 if task in task_queue.queue else 0
    
    print(f"\n{'='*60}")
    print(f"🎨 任务已加入队列：{task_id}")
    print(f"队列位置：{queue_position}")
    print(f"{'='*60}\n")
    
    return jsonify({
        'success': True,
        'taskId': task_id,
        'queuePosition': queue_position,
        'message': '任务已加入队列'
    })

@app.route('/output/<filename>')
def serve_image(filename):
    """提供图片访问"""
    return send_from_directory('output', filename)

@app.route('/')
def index():
    """提供首页"""
    return send_from_directory('.', 'index.html')

@app.route('/js/<path:filename>')
def serve_js(filename):
    """提供 JS 文件"""
    return send_from_directory('js', filename, mimetype='application/javascript')

@app.route('/css/<path:filename>')
def serve_css(filename):
    """提供 CSS 文件"""
    return send_from_directory('css', filename, mimetype='text/css')

@app.route('/output/<path:filename>')
def serve_output(filename):
    """提供 output 目录的图片"""
    return send_from_directory('output', filename, mimetype='image/jpeg')

@app.route('/api/prompts/<template_id>/<ratio>')
def get_prompt(template_id, ratio):
    """获取指定模板和比例的提示词"""
    # 映射比例到文件名
    ratio_files = {
        '1:1': 'prompts_square.md',
        '3:4': 'prompts_portrait.md',
        '4:3': 'prompts_landscape.md'
    }
    
    if ratio not in ratio_files:
        return jsonify({
            'success': False,
            'error': '无效的比例，支持 1:1, 3:4, 4:3'
        }), 400
    
    # 读取提示词文件
    prompts_file = os.path.join(os.path.dirname(__file__), 'prompts', ratio_files[ratio])
    
    if not os.path.exists(prompts_file):
        return jsonify({
            'success': False,
            'error': '提示词文件不存在'
        }), 404
    
    with open(prompts_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 查找指定模板的提示词
    import re
    pattern = rf'### 模板 {template_id}：.+?\*\*提示词\*\*：\n\n```\n(.+?)\n```'
    match = re.search(pattern, content, re.DOTALL)
    
    if match:
        prompt = match.group(1).strip()
        return jsonify({
            'success': True,
            'templateId': template_id,
            'ratio': ratio,
            'prompt': prompt
        })
    else:
        return jsonify({
            'success': False,
            'error': f'未找到模板 {template_id} 的提示词'
        }), 404

@app.route('/api/queue/status')
def get_queue_status():
    """获取队列状态"""
    with queue_lock:
        queue_size = task_queue.qsize()
        current = current_task
        tasks = list(task_queue.queue)
        
        # 构建队列列表
        queue_list = []
        for i, task in enumerate(tasks, 1):
            queue_list.append({
                'position': i,
                'taskId': task['task_id'],
                'createdAt': task['created_at']
            })
        
        return jsonify({
            'success': True,
            'queueSize': queue_size,
            'currentTask': {
                'taskId': current['task_id'],
                'createdAt': current['created_at']
            } if current else None,
            'queue': queue_list
        })

@app.route('/api/task/<task_id>/status')
def get_task_status(task_id):
    """获取任务状态"""
    with queue_lock:
        # 检查是否在队列中
        for i, task in enumerate(list(task_queue.queue), 1):
            if task['task_id'] == task_id:
                return jsonify({
                    'success': True,
                    'taskId': task_id,
                    'status': 'queued',
                    'queuePosition': i
                })
        
        # 检查是否正在处理
        if current_task and current_task['task_id'] == task_id:
            return jsonify({
                'success': True,
                'taskId': task_id,
                'status': 'processing'
            })
        
        # 检查是否已完成
        if task_id in completed_tasks:
            task_info = completed_tasks[task_id]
            return jsonify({
                'success': True,
                'taskId': task_id,
                'status': task_info['status'],
                **task_info
            })
        
        return jsonify({
            'success': False,
            'error': '任务不存在'
        }), 404

@app.route('/health')
def health():
    """健康检查"""
    return jsonify({'status': 'ok', 'message': '即梦 AI 绘画服务运行中'})

if __name__ == '__main__':
    # 确保 output 目录存在
    os.makedirs('output', exist_ok=True)
    
    print("\n" + "="*60)
    print("🚀 即梦 AI 绘画服务启动")
    print("="*60)
    print(f"📁 项目目录：{os.path.dirname(__file__)}")
    print(f"🌐 访问地址：http://localhost:3000")
    print(f"🔌 API 端点：http://localhost:3000/api/generate")
    print("="*60 + "\n")
    
    app.run(debug=True, port=3000, host='0.0.0.0')
