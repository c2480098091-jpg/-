<template>
  <div class="settings">
    <el-card>
      <div slot="header">
        <span>系统设置</span>
      </div>
      
      <el-form label-width="120px" style="max-width: 600px">
        <el-form-item label="小程序名称">
          <el-input v-model="config.appName" />
        </el-form-item>
        
        <el-form-item label="API地址">
          <el-input v-model="config.apiUrl" />
        </el-form-item>
        
        <el-form-item label="关于我们">
          <el-input type="textarea" :rows="4" v-model="config.aboutUs" />
        </el-form-item>
        
        <el-form-item label="联系邮箱">
          <el-input v-model="config.contactEmail" />
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary">保存设置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'Settings',
  data() {
    return {
      config: {
        appName: '南海珊瑚礁生物科普',
        apiUrl: 'http://localhost:3000',
        aboutUs: '本小程序致力于南海珊瑚礁生物科普，提高公众海洋保护意识',
        contactEmail: 'contact@coral-reef.cn'
      }
    }
  }
}
</script>
