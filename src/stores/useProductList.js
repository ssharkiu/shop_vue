
// 导入 axios 用于发送 HTTP 请求
import axios from "axios";
// 导入 defineStore 函数用于创建 Pinia 存储
import { defineStore } from "pinia";

// API 基础 URL
const Base_URL = "http://localhost:5245/";

/**
 * 产品列表存储
 * 用于管理产品数据的状态和操作
 */
const useProductList = defineStore("productList", {
    // 状态定义
    state: () => ({
        Products: [],  // 存储产品列表数据
        ProductType: [],  // 存储产品类型数据
    }),
    
    // 计算属性
    getters:{},
    
    // 方法定义
    actions:{
        /**
         * 获取所有产品数据
         * 从后端 API 请求产品列表并存储到状态中
         */
        async getAllProduct(){
            try { // 错误捕获
                // 发送 GET 请求到后端 API
                const res = await axios.get(Base_URL + "api/Product/GetProductList");
                // 将后端返回的数据存储到状态中
                this.Products = res.data.data;
                // 打印数据到控制台，用于调试
                console.log("接口返回数据：", this.Products); 
            } catch (err) {
                // 处理请求错误
                console.error("请求失败：", err.message);
                console.error("请求地址：", Base_URL + "api/Product/GetProductList");
            }
        },
        async getProductsByCategory(url) {
            await axios.get(Base_URL + "api/Product/GetProductByCategory/" + url).then(res => {
                this.Products = res.data.data
            })
        },
         async getProductsByFeatured() {
            await axios.get(Base_URL + "api/Product/GetFeaturedProducts").then(res => {
                this.Products = res.data.data
            })
    },
    }
});

// 导出存储实例
export default useProductList;
