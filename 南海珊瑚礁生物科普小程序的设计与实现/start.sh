#!/bin/bash

# 南海珊瑚礁生物科普小程序 - 快速启动脚本

echo "========================================="
echo "  南海珊瑚礁生物科普小程序"
echo "  快速启动"
echo "========================================="
echo ""
echo "📝 选项说明："
echo "  1 - 仅启动后端服务"
echo "  2 - 仅启动前端管理"
echo "  3 - 同时启动后端和前端"
echo "  4 - 启动所有服务（后端+前端+小程序）"
echo ""
echo "💡 选项4会自动打开微信小程序开发者工具"
echo ""

# 检查后端依赖
if [ ! -d "backend/node_modules" ]; then
    echo "📦 安装后端依赖..."
    cd backend && npm install && cd ..
fi

# 检查前端依赖
if [ ! -d "admin/node_modules" ]; then
    echo "📦 安装前端依赖..."
    cd admin && npm install && cd ..
fi

echo ""
echo "========================================="
echo "  启动选项"
echo "========================================="
echo "1. 仅启动后端服务"
echo "2. 仅启动前端管理"
echo "3. 同时启动后端和前端"
echo "4. 启动所有服务（后端+前端+小程序）"
echo "========================================="
echo ""
read -p "请选择启动方式 (1/2/3/4): " choice

case $choice in
    1)
        echo ""
        echo "🚀 启动后端服务..."
        cd backend && npm run dev
        ;;
    2)
        echo ""
        echo "🚀 启动前端管理..."
        cd admin && npm run serve
        ;;
    3)
        echo ""
        echo "🚀 同时启动后端和前端..."
        
        # 启动后端
        echo "启动后端服务..."
        cd backend
        npm run dev &
        BACKEND_PID=$!
        cd ..
        
        # 等待后端启动
        sleep 3
        
        # 启动前端
        echo "启动前端管理..."
        cd admin
        npm run serve &
        FRONTEND_PID=$!
        cd ..
        
        # 等待前端启动
        sleep 5
        
        echo ""
        echo "========================================="
        echo "  服务已启动"
        echo "========================================="
        echo "后端服务: http://localhost:3000"
        echo "前端管理: http://localhost:8080"
        echo ""
        echo "按 Ctrl+C 停止所有服务"
        echo "========================================="
        
        # 等待进程
        wait $BACKEND_PID $FRONTEND_PID
        ;;
    4)
        echo ""
        echo "🚀 启动所有服务（后端+前端+小程序）..."
        
        # 启动后端
        echo "启动后端服务..."
        cd backend
        npm run dev &
        BACKEND_PID=$!
        cd ..
        
        # 等待后端启动
        sleep 3
        
        # 启动前端
        echo "启动前端管理..."
        cd admin
        npm run serve &
        FRONTEND_PID=$!
        cd ..
        
        # 等待前端启动
        sleep 5
        
        # 打开微信小程序
        echo "打开微信小程序..."
        if [ -d "/Applications/wechatwebdevtools.app" ]; then
            # macOS 微信开发者工具路径
            open -a "wechatwebdevtools" "/Users/guosongqing/Desktop/南海珊瑚礁生物科普小程序的设计与实现/miniprogram"
            echo "✅ 已自动打开微信开发者工具"
        else
            echo "⚠️  未找到微信开发者工具"
            echo "请手动打开：微信开发者工具 → 打开项目 → 选择 miniprogram 目录"
        fi
        
        echo ""
        echo "========================================="
        echo "  所有服务已启动"
        echo "========================================="
        echo "后端服务: http://localhost:3000"
        echo "前端管理: http://localhost:8080"
        echo "微信小程序: 项目已导入"
        echo ""
        echo "按 Ctrl+C 停止后端和前端服务"
        echo "========================================="
        
        # 等待进程
        wait $BACKEND_PID $FRONTEND_PID
        ;;
    *)
        echo "无效的选择"
        exit 1
        ;;
esac
