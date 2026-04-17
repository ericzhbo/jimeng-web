# 即梦 AI 绘画 - 部署说明

## 项目结构

```
jimeng-web/
├── app.py                    # Flask 后端（需要即梦 API）
├── index.html                # 前端页面
├── js/
│   └── config.js             # 模板配置
├── prompts/                  # 提示词文件（15 个模板 × 3 种比例）
│   ├── prompts_1-1 正方形构图.md
│   ├── prompts_4-3 横向构图.md
│   └── prompts_分类整理版.md
├── output/                   # 生成的图片存储目录
├── requirements.txt          # Python 依赖
├── README.md                 # 使用说明
└── DEPLOYMENT.md             # 部署说明
```

## ⚠️ 重要说明

**本项目依赖即梦 AI API**，有两种部署方式：

### 方式一：使用火山引擎即梦 API（推荐）

需要自行申请火山引擎 API Key：
1. 访问 https://www.volcengine.com/
2. 注册账号并申请即梦 API 权限
3. 获取 ACCESS_KEY_ID 和 SECRET_ACCESS_KEY
4. 修改 app.py 添加 API 调用逻辑

### 方式二：作为纯静态网站部署

如果只需要展示功能（不使用 AI 生成）：
1. 直接使用 index.html 和静态资源
2. 删除 app.py 和 requirements.txt
3. 部署到任何静态托管服务（Vercel、Netlify、GitHub Pages）

## 本地开发部署

### 1. 安装依赖

```bash
cd jimeng-web
pip3 install -r requirements.txt
```

### 2. 配置 API（如果使用 AI 生成功能）

需要修改 `app.py`，添加您的即梦 API 配置：

```python
# 在 app.py 中添加
ACCESS_KEY_ID = 'your_access_key'
SECRET_ACCESS_KEY = 'your_secret_key'
```

### 3. 启动服务

```bash
python3 app.py
```

访问 http://localhost:3000

## 云服务器部署

### 环境要求
- Python 3.8+
- pip3
- 网络连接（访问即梦 API）

### 部署步骤

1. **上传项目文件**
   ```bash
   scp -r jimeng-web user@server:/var/www/
   ```

2. **安装依赖**
   ```bash
   cd /var/www/jimeng-web
   pip3 install -r requirements.txt
   ```

3. **配置 systemd 服务**（可选）
   
   创建 `/etc/systemd/system/jimeng-web.service`:
   ```ini
   [Unit]
   Description=Jimeng AI Painting Web Service
   After=network.target

   [Service]
   User=www-data
   WorkingDirectory=/var/www/jimeng-web
   ExecStart=/usr/bin/python3 /var/www/jimeng-web/app.py
   Restart=always

   [Install]
   WantedBy=multi-user.target
   ```

   启动服务：
   ```bash
   sudo systemctl enable jimeng-web
   sudo systemctl start jimeng-web
   ```

4. **配置 Nginx 反向代理**（可选）
   
   创建 `/etc/nginx/sites-available/jimeng-web`:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://127.0.0.1:3000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

## 依赖说明

### Python 依赖
- **Flask**: Web 框架
- **flask-cors**: 跨域支持

### 系统依赖
- Python 3.8+
- pip3

### 可选依赖（如果使用即梦 API）
- 火山引擎 SDK
- 有效的 API Key

## 环境变量（可选）

```bash
export JIMENG_ACCESS_KEY=your_access_key
export JIMENG_SECRET_KEY=your_secret_key
```

## 安全建议

1. **不要将 API Key 提交到代码仓库**
2. 使用环境变量存储敏感信息
3. 配置防火墙只开放必要端口
4. 启用 HTTPS（使用 Let's Encrypt 等）

## 故障排查

### 无法启动服务
```bash
# 检查端口是否被占用
lsof -i :3000

# 查看日志
journalctl -u jimeng-web -f
```

### API 调用失败
- 检查网络连接
- 验证 API Key 是否有效
- 查看 API 配额是否用完

## 技术支持

如有问题，请检查：
1. Python 版本是否 >= 3.8
2. 依赖是否完全安装
3. API Key 是否正确配置
4. 网络连接是否正常
