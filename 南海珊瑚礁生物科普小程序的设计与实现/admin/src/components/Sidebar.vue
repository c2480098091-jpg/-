<template>
  <div class="sidebar">
    <!-- Logo -->
    <div class="sidebar-logo">
      <img src="@/assets/logo.png" alt="Logo" />
      <h1>珊瑚礁科普管理</h1>
    </div>
    
    <!-- 菜单 -->
    <el-menu
      :default-active="activeMenu"
      :collapse="false"
      :unique-opened="true"
      background-color="#304156"
      text-color="#bfcbd9"
      active-text-color="#409eff"
      router
    >
      <el-menu-item index="/dashboard">
        <i class="el-icon-data-line"></i>
        <span slot="title">数据概览</span>
      </el-menu-item>
      
      <el-submenu index="species">
        <template slot="title">
          <i class="el-icon-s-help"></i>
          <span>生物管理</span>
        </template>
        <el-menu-item index="/species">生物列表</el-menu-item>
        <el-menu-item index="/species/create">添加生物</el-menu-item>
        <el-menu-item index="/categories">分类管理</el-menu-item>
      </el-submenu>
      
      <el-submenu index="articles">
        <template slot="title">
          <i class="el-icon-document"></i>
          <span>科普文章</span>
        </template>
        <el-menu-item index="/articles">文章列表</el-menu-item>
        <el-menu-item index="/articles/create">添加文章</el-menu-item>
      </el-submenu>
      
      <el-menu-item index="/users">
        <i class="el-icon-user"></i>
        <span slot="title">用户管理</span>
      </el-menu-item>
      
      <el-menu-item index="/achievements">
        <i class="el-icon-medal"></i>
        <span slot="title">成就管理</span>
      </el-menu-item>
      
      <el-menu-item index="/settings">
        <i class="el-icon-setting"></i>
        <span slot="title">系统设置</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script>
export default {
  name: 'Sidebar',
  computed: {
    activeMenu() {
      const route = this.$route
      const { meta, path } = route
      if (meta.activeMenu) {
        return meta.activeMenu
      }
      return path
    }
  }
}
</script>

<style lang="scss" scoped>
.sidebar {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  
  &::-webkit-scrollbar {
    width: 0;
  }
}

.sidebar-logo {
  position: relative;
  width: 100%;
  height: 50px;
  line-height: 50px;
  background: #2b3a4b;
  text-align: center;
  overflow: hidden;
  
  img {
    width: 32px;
    height: 32px;
    vertical-align: middle;
    margin-right: 10px;
  }
  
  h1 {
    display: inline-block;
    margin: 0;
    color: #fff;
    font-weight: 600;
    line-height: 50px;
    font-size: 16px;
    font-family: Avenir, Helvetica Neue, Arial, Helvetica, sans-serif;
    vertical-align: middle;
  }
}

.el-menu {
  border: none;
  height: 100%;
  width: 100% !important;
}
</style>
