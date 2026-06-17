<template>
  <div class="dashboard">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: #409eff">
              <i class="el-icon-user"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">1,234</div>
              <div class="stat-label">用户总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: #67c23a">
              <i class="el-icon-s-help"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">256</div>
              <div class="stat-label">物种数量</div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: #e6a23c">
              <i class="el-icon-document"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">89</div>
              <div class="stat-label">科普文章</div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon" style="background: #f56c6c">
              <i class="el-icon-view"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">12,345</div>
              <div class="stat-label">总浏览量</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="12">
        <el-card>
          <div slot="header">
            <span>浏览趋势</span>
          </div>
          <div ref="viewTrendChart" style="height: 300px"></div>
        </el-card>
      </el-col>
      
      <el-col :span="12">
        <el-card>
          <div slot="header">
            <span>物种分布</span>
          </div>
          <div ref="speciesChart" style="height: 300px"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>最新动态</span>
          </div>
          <el-table :data="recentActivities" style="width: 100%">
            <el-table-column prop="time" label="时间" width="180"></el-table-column>
            <el-table-column prop="user" label="用户" width="150"></el-table-column>
            <el-table-column prop="action" label="操作"></el-table-column>
            <el-table-column prop="target" label="目标"></el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import * as echarts from 'echarts'

export default {
  name: 'Dashboard',
  data() {
    return {
      recentActivities: [
        { time: '2024-03-11 10:30', user: '海洋爱好者', action: '收藏了', target: '蜂巢珊瑚' },
        { time: '2024-03-11 10:25', user: '潜水员小王', action: '浏览了', target: '鹿角珊瑚' },
        { time: '2024-03-11 10:20', user: '新用户001', action: '完成了', target: '初探珊瑚礁成就' },
        { time: '2024-03-11 10:15', user: '环保志愿者', action: '分享了', target: '珊瑚白化现象解析' },
        { time: '2024-03-11 10:10', user: '科研人员', action: '上传了', target: '大法螺照片' }
      ]
    }
  },
  mounted() {
    this.initCharts()
  },
  methods: {
    initCharts() {
      // 浏览趋势图
      const viewTrendChart = echarts.init(this.$refs.viewTrendChart)
      viewTrendChart.setOption({
        tooltip: {
          trigger: 'axis'
        },
        xAxis: {
          type: 'category',
          data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
        },
        yAxis: {
          type: 'value'
        },
        series: [{
          name: '浏览量',
          type: 'line',
          smooth: true,
          data: [1200, 1320, 1010, 1340, 1900, 2300, 2100],
          areaStyle: {
            color: 'rgba(64, 158, 255, 0.2)'
          },
          itemStyle: {
            color: '#409eff'
          }
        }]
      })
      
      // 物种分布图
      const speciesChart = echarts.init(this.$refs.speciesChart)
      speciesChart.setOption({
        tooltip: {
          trigger: 'item'
        },
        legend: {
          bottom: 0
        },
        series: [{
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: true,
            formatter: '{b}: {c} ({d}%)'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 16,
              fontWeight: 'bold'
            }
          },
          data: [
            { value: 120, name: '珊瑚类' },
            { value: 80, name: '鱼类' },
            { value: 30, name: '软体动物' },
            { value: 15, name: '甲壳类' },
            { value: 11, name: '其他' }
          ]
        }]
      })
      
      // 响应式调整
      window.addEventListener('resize', () => {
        viewTrendChart.resize()
        speciesChart.resize()
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.dashboard {
  .stat-card {
    .stat-content {
      display: flex;
      align-items: center;
      
      .stat-icon {
        width: 60px;
        height: 60px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 20px;
        
        i {
          font-size: 30px;
          color: #fff;
        }
      }
      
      .stat-info {
        .stat-value {
          font-size: 28px;
          font-weight: bold;
          color: #333;
          margin-bottom: 5px;
        }
        
        .stat-label {
          font-size: 14px;
          color: #999;
        }
      }
    }
  }
}
</style>
