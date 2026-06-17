<template>
  <div class="articles-edit">
    <el-card>
      <div slot="header">
        <span>{{ isEdit ? '编辑文章' : '添加文章' }}</span>
      </div>
      
      <el-form ref="form" :model="form" label-width="100px">
        <el-form-item label="文章标题">
          <el-input v-model="form.title" placeholder="请输入文章标题" />
        </el-form-item>
        
        <el-form-item label="文章分类">
          <el-select v-model="form.category" placeholder="请选择分类" style="width: 100%">
            <el-option label="生态系统" value="ecosystem" />
            <el-option label="珊瑚白化" value="bleaching" />
            <el-option label="保护措施" value="protection" />
            <el-option label="科研动态" value="research" />
            <el-option label="法规政策" value="policy" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="封面图">
          <el-upload action="/api/upload/image" list-type="picture-card">
            <i class="el-icon-plus"></i>
          </el-upload>
        </el-form-item>
        
        <el-form-item label="文章内容">
          <el-input type="textarea" :rows="10" placeholder="请输入文章内容" />
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary">提交</el-button>
          <el-button>取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'ArticlesEdit',
  data() {
    return {
      isEdit: false,
      form: {
        title: '',
        category: '',
        content: ''
      }
    }
  }
}
</script>
