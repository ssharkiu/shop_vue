<template>
    <div class="common-layout">
      <el-container>
       <el-header>

         </el-header>

         <el-main>
            <Nav />
            <router-view></router-view>

         </el-main>
      </el-container>
   </div>
</template>

<script setup>
import ProductList from "@/components/ProductList.vue";
import Nav from "@/components/Nav.vue"


</script>

<style> 

</style>