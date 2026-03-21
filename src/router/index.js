// 导入路由创建函数
import { createRouter, createWebHashHistory } from "vue-router";
// 导入首页组件
import Home from "@/pages/Home/Home.vue";



/**
 * 创建路由实例
 * - 使用 createWebHashHistory 模式，URL 中会包含 # 符号
 * - 定义路由规则，将根路径映射到首页组件
 */
const router = createRouter({
    // 使用哈希历史模式
    history: createWebHashHistory(),
    
    // 路由规则配置
    routes: [
        {
            path: "/",  // 根路径
            // name: "Home",  // 路由名称
            // component: Home  // 对应的组件
        },
        // 可以在这里添加更多路由规则
        // 例如：
        // {
        //     path: "/detail/:id",
        //     name: "ProductDetail",
        //     component: () => import("@/pages/ProductDetail.vue")
        // }
    ]
});

// 导出路由实例
export default router;     