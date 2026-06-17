<template>
  <div class="navbar">
    <!-- 面包屑 -->
    <div class="breadcrumb">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item v-for="item in breadcrumbs" :key="item.path">{{ item.meta.title }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    
    <!-- 用户信息 -->
    <div class="user-info">
      <el-dropdown @command="handleCommand">
        <div class="user-dropdown">
          <el-avatar :size="32" :src="userInfo?.avatar || defaultAvatar"></el-avatar>
          <span class="username">{{ userInfo?.nickname || '管理员' }}</span>
          <i class="el-icon-arrow-down"></i>
        </div>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="profile">
            <i class="el-icon-user"></i> 个人中心
          </el-dropdown-item>
          <el-dropdown-item command="logout">
            <i class="el-icon-switch-button"></i> 退出登录
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Navbar',
  data() {
    return {
      defaultAvatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif'
    }
  },
  computed: {
    ...mapGetters(['userInfo']),
    breadcrumbs() {
      return this.$route.matched.filter(item => item.meta && item.meta.title)
    }
  },
  methods: {
    handleCommand(command) {
      if (command === 'logout') {
        this.$confirm('确认退出登录吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$store.dispatch('logout')
          this.$router.push('/login')
          this.$message.success('已退出登录')
        })
      } else if (command === 'profile') {
        this.$message.info('个人中心功能开发中...')
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.navbar {
  height: $navbar-height;
  line-height: $navbar-height;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  padding: 0 $gap;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .breadcrumb {
    .el-breadcrumb {
      line-height: $navbar-height;
    }
  }
  
  .user-info {
    .user-dropdown {
      display: flex;
      align-items: center;
      cursor: pointer;
      
      .el-avatar {
        margin-right: 10px;
      }
      
      .username {
        margin-right: 5px;
        font-size: 14px;
      }
    }
  }
}
</style>
