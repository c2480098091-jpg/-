<template>
  <div class="species-edit">
    <el-card>
      <div slot="header">
        <span>{{ isEdit ? '编辑物种' : '添加物种' }}</span>
      </div>
      
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="中文名称" prop="name_cn">
          <el-input v-model="form.name_cn" placeholder="请输入中文名称" />
        </el-form-item>
        
        <el-form-item label="英文名称" prop="name_en">
          <el-input v-model="form.name_en" placeholder="请输入英文名称" />
        </el-form-item>
        
        <el-form-item label="拉丁学名" prop="name_latin">
          <el-input v-model="form.name_latin" placeholder="请输入拉丁学名" />
        </el-form-item>
        
        <el-form-item label="所属分类" prop="category_id">
          <el-select v-model="form.category_id" placeholder="请选择分类" style="width: 100%">
            <el-option
              v-for="category in categories"
              :key="category.id"
              :label="category.name"
              :value="category.id"
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="保护级别" prop="protection_level">
          <el-radio-group v-model="form.protection_level">
            <el-radio label="none">无</el-radio>
            <el-radio label="level3">三级</el-radio>
            <el-radio label="level2">二级</el-radio>
            <el-radio label="level1">一级</el-radio>
          </el-radio-group>
        </el-form-item>
        
        <el-form-item label="物种描述" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="请输入物种描述"
          />
        </el-form-item>
        
        <el-form-item label="形态特征">
          <el-input
            v-model="form.morphology"
            type="textarea"
            :rows="3"
            placeholder="请输入形态特征"
          />
        </el-form-item>
        
        <el-form-item label="栖息环境">
          <el-input
            v-model="form.habitat"
            type="textarea"
            :rows="3"
            placeholder="请输入栖息环境"
          />
        </el-form-item>
        
        <el-form-item label="地理分布">
          <el-input
            v-model="form.distribution"
            type="textarea"
            :rows="3"
            placeholder="请输入地理分布"
          />
        </el-form-item>
        
        <el-form-item label="生态习性">
          <el-input
            v-model="form.ecology"
            type="textarea"
            :rows="3"
            placeholder="请输入生态习性"
          />
        </el-form-item>
        
        <el-form-item label="保护现状">
          <el-input
            v-model="form.conservation_status"
            type="textarea"
            :rows="3"
            placeholder="请输入保护现状"
          />
        </el-form-item>
        
        <el-form-item label="物种图片">
          <el-upload
            action="/api/upload/images"
            list-type="picture-card"
            :file-list="imageList"
            :on-success="handleImageSuccess"
            :on-remove="handleImageRemove"
            multiple
          >
            <i class="el-icon-plus"></i>
          </el-upload>
          <div class="tip">建议上传多张不同角度的照片，支持jpg、png格式</div>
        </el-form-item>
        
        <el-form-item label="视频链接">
          <el-input v-model="form.video_url" placeholder="请输入视频链接" />
        </el-form-item>
        
        <el-form-item label="地理位置">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-input v-model="form.latitude" placeholder="纬度" />
            </el-col>
            <el-col :span="12">
              <el-input v-model="form.longitude" placeholder="经度" />
            </el-col>
          </el-row>
        </el-form-item>
        
        <el-form-item label="排序">
          <el-input-number v-model="form.sort_order" :min="0" :max="9999" />
        </el-form-item>
        
        <el-form-item label="状态">
          <el-switch v-model="form.status" :active-value="1" :inactive-value="0" />
          <span style="margin-left: 10px">{{ form.status ? '显示' : '隐藏' }}</span>
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="loading">
            {{ loading ? '提交中...' : '提交' }}
          </el-button>
          <el-button @click="handleCancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import request from '@/utils/request'

export default {
  name: 'SpeciesEdit',
  data() {
    return {
      loading: false,
      isEdit: false,
      categories: [],
      imageList: [],
      form: {
        name_cn: '',
        name_en: '',
        name_latin: '',
        category_id: null,
        protection_level: 'none',
        description: '',
        morphology: '',
        habitat: '',
        distribution: '',
        ecology: '',
        conservation_status: '',
        images: [],
        video_url: '',
        latitude: '',
        longitude: '',
        sort_order: 0,
        status: 1
      },
      rules: {
        name_cn: [
          { required: true, message: '请输入中文名称', trigger: 'blur' }
        ],
        category_id: [
          { required: true, message: '请选择分类', trigger: 'change' }
        ]
      }
    }
  },
  mounted() {
    this.loadCategories()
    const id = this.$route.params.id
    if (id) {
      this.isEdit = true
      this.loadDetail(id)
    }
  },
  methods: {
    async loadCategories() {
      try {
        const res = await this.$http.get('/species/categories')
        if (res.code === 200) {
          this.categories = this.flattenCategories(res.data)
        }
      } catch (error) {
        console.error('加载分类失败:', error)
      }
    },
    flattenCategories(categories) {
      const result = []
      const flatten = (list) => {
        list.forEach(item => {
          result.push(item)
          if (item.children && item.children.length) {
            flatten(item.children)
          }
        })
      }
      flatten(categories)
      return result
    },
    async loadDetail(id) {
      try {
        const res = await request({
          url: `/species/${id}`,
          method: 'get'
        })
        
        if (res.code === 200) {
          this.form = res.data
          
          // 处理图片列表
          if (res.data.images) {
            const images = typeof res.data.images === 'string' 
              ? JSON.parse(res.data.images) 
              : res.data.images
            this.imageList = images.map((url, index) => ({
              name: `image-${index}`,
              url: url
            }))
            this.form.images = images
          }
        }
      } catch (error) {
        this.$message.error('加载详情失败')
      }
    },
    handleImageSuccess(response, file, fileList) {
      if (response.code === 200) {
        this.form.images.push(response.data.url)
        this.imageList = fileList
      }
    },
    handleImageRemove(file, fileList) {
      this.form.images = fileList.map(item => item.response?.data?.url || item.url)
      this.imageList = fileList
    },
    async handleSubmit() {
      this.$refs.form.validate(async valid => {
        if (valid) {
          this.loading = true
          try {
            const url = this.isEdit ? `/species/${this.$route.params.id}` : '/species'
            const method = this.isEdit ? 'put' : 'post'
            
            const res = await request({
              url,
              method,
              data: {
                ...this.form,
                images: JSON.stringify(this.form.images)
              }
            })
            
            if (res.code === 200) {
              this.$message.success('保存成功')
              this.$router.push('/species')
            }
          } catch (error) {
            this.$message.error('保存失败')
          } finally {
            this.loading = false
          }
        }
      })
    },
    handleCancel() {
      this.$router.back()
    }
  }
}
</script>

<style lang="scss" scoped>
.species-edit {
  .tip {
    color: #999;
    font-size: 12px;
    margin-top: 5px;
  }
}
</style>
