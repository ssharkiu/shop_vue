// 导入 axios 用于发送 HTTP 请求
import axios from "axios";
// 导入 defineStore 函数用于创建 Pinia 存储
import { defineStore } from "pinia";
// API 基础 URL
const Base_URL = "http://localhost:5245/";

const useCategory = defineStore("category", {
    // 状态定义
    state: () => ({
        Categories: [],  // 存储分类数据
    }),
    getters:{},
    actions:{
        /**
         * 获取所有分类
         */
        async getCategories() {
            try {
                const response = await axios.get(Base_URL+"api/Category/GetCategories");
                this.Categories = response.data.data; // 后端返回的数据结构为 { data: [...] }
            } catch (error) {
                console.error("获取分类失败:", error);
            }
        },

         async getProductsByCategory(url) {
            try {
                const response = await axios.get(`${Base_URL}api/Product/GetProductByCategory/${url}`);
                return response.data.data; // 返回分类对应的产品列表
            } catch (error) {
                console.error("获取分类产品失败:", error);
                return []; // 发生错误时返回空数组
            }
    }
        }
});

// 导出存储实例
export default useCategory;