
import axios from "axios";
import { defineStore } from "pinia";
const Base_URL = "http://localhost:5245/";
const useProductList = defineStore("productList", {
    state: () => ({
        Products: [],
        ProductType: [],
    }),
    getters:{},
    actions:{
        // async getAllProduct(){
        //     await axios.get(Base_URL + "api/Product/GetProductList")
        //     .then(res=>{
        //             this.Products = res.data.data;
        //             console.log(this.Products); 
        //     });
        // }

         async getAllProduct(){
            try { // 补充错误捕获
                // 去掉 .then ，只用 await
                const res = await axios.get(Base_URL + "api/Product/GetProductList");
                this.Products = res.data.data;
                console.log("接口返回数据：", this.Products); 
            } catch (err) {
                console.error("请求失败：", err.message);
                console.error("请求地址：", Base_URL + "api/Product/GetProductList");
            }
        }
    }
   });
   export default useProductList;
