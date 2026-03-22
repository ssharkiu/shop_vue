<template>
    <!-- 产品列表容器 -->
    <div class="container">
        <!-- 遍历产品列表，为每个产品创建一个卡片 -->
        <div 
            v-for="product in ProductList.Products" 
            :key="product.id" 
            class="product"
        >
            <!-- 产品图片 -->
            <a @click="detail(product.id)">
                <img class="media-img" :src="product.imageUrl" alt="">
            </a>
            
            <!-- 产品信息 -->
            <div class="media-body">
                <!-- 产品标题 -->
                <a @click="detail(product.id)">
                    <h3>{{ product.title }}</h3>
                </a>
                <!-- 产品描述 -->
                <p>{{ product.description }}</p>

                <!-- 产品价格（如果有变体） -->
                <template v-if="product.variants!=null && product.variants.length>0">
                    <h5 class="price">{{ getMinPrice(product) }}</h5>
                </template>
                
            </div>
        </div>
    </div>
</template>


<script setup>
// 导入产品列表存储
import useProductList from "@/stores/useProductList";
// 导入 Vue 的 onMounted 生命周期钩子
import { onMounted } from "vue";
// 导入路由（用于导航到产品详情页）
import { useRouter } from "vue-router";

// 创建产品列表存储实例
const ProductList = useProductList();

const route = useRouter();
// 组件挂载时获取产品数据
onMounted(async () => {
    // 调用存储中的方法获取所有产品
    if(ProductList.Products.length==0)
{
    await ProductList.getProductsByCategory(route.params.url);

}
});

/**
 * 导航到产品详情页
 * @param {number} id - 产品ID
 */
function detail(id) {
    route.push({
        path: `/detail/${id}`
    });
}

/**
 * 获取产品的最低价格
 * @param {Object} product - 产品对象
 * @returns {string} 价格文本
 */
const getMinPrice = function GetPriceText(product) {
    var variants = product.variants;
    
    // 如果没有变体，返回空字符串
    if (variants.length == 0) {
        return "";
    } 
    // 如果只有一个变体，直接返回该变体的价格
    else if (variants.length == 1) {
        return "￥" + variants[0].price;
    }

    // 如果有多个变体，计算最低价格
    var prices = variants.map(variant => variant.price);
    var minPrice = Math.min(...prices);

    return "最低￥" + minPrice + "起";
}
</script>


<style scoped>
.container .product {
    width: 100%;
}

.media-img {
    /* margin: 20px;
    max-height: 200px;
    max-width: 200px;
    border-radius: 6px;
    margin-bottom: 10px;
    transition: transform .2s;
    flex: 1; */
      margin: 20px;
    /* 固定宽高，所有图片完全一致 */
    width: 200px;
    height: 200px;
    /* 保持图片比例，不拉伸变形，填满容器 */
    object-fit: cover;
    border-radius: 6px;
    margin-bottom: 10px;
    transition: transform .2s;
}

a:hover {
    color: purple;
    text-decoration: underline;
}

.media-img:hover {
    transform: scale(1.1);
}

.product {
    width: 200px;
    text-align: center;
    display: flex;
}

.media-body {
    text-align: left;
    flex: 1;
    margin-left: 20px;
}

.price {
    color: green;
}
</style>



