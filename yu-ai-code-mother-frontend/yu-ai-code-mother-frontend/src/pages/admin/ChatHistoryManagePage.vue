<template>
  <div id="chatHistoryManagePage">
    <a-form layout="inline" :model="searchParams" @finish="doSearch">
      <a-form-item label="应用 ID">
        <a-input v-model:value="filterAppId" placeholder="应用 ID" allow-clear />
      </a-form-item>
      <a-form-item label="用户 ID">
        <a-input v-model:value="filterUserId" placeholder="用户 ID" allow-clear />
      </a-form-item>
      <a-form-item label="消息类型">
        <a-select v-model:value="filterMessageType" placeholder="全部" allow-clear style="width: 120px">
          <a-select-option value="user">用户</a-select-option>
          <a-select-option value="ai">AI</a-select-option>
        </a-select>
      </a-form-item>
      <a-form-item label="内容关键词">
        <a-input v-model:value="filterMessage" placeholder="模糊匹配消息内容" allow-clear />
      </a-form-item>
      <a-form-item>
        <a-button type="primary" html-type="submit">搜索</a-button>
      </a-form-item>
    </a-form>
    <a-divider />

    <a-table
      :columns="columns"
      :data-source="data"
      :pagination="pagination"
      :scroll="{ x: 1400 }"
      @change="doTableChange"
      :row-key="(record: API.ChatHistory) => String(record.id)"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.dataIndex === 'message'">
          <a-tooltip :title="record.message">
            <div class="message-cell">{{ record.message }}</div>
          </a-tooltip>
        </template>
        <template v-else-if="column.dataIndex === 'messageType'">
          <a-tag v-if="record.messageType === 'user'" color="blue">用户</a-tag>
          <a-tag v-else-if="record.messageType === 'ai'" color="purple">AI</a-tag>
          <span v-else>{{ record.messageType }}</span>
        </template>
        <template v-else-if="column.dataIndex === 'createTime'">
          {{ formatTime(record.createTime) }}
        </template>
        <template v-else-if="column.key === 'action'">
          <a-popconfirm title="确定删除这条对话记录吗？" @confirm="deleteRecord(record.id)">
            <a-button danger size="small">删除</a-button>
          </a-popconfirm>
        </template>
      </template>
    </a-table>
  </div>
</template>

<script lang="ts" setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { message } from 'ant-design-vue'
import { listAllChatHistoryByPageForAdmin, remove1 } from '@/api/chatHistoryController'
import { formatTime } from '@/utils/time'

const columns = [
  { title: 'ID', dataIndex: 'id', width: 100, fixed: 'left' as const },
  { title: '应用 ID', dataIndex: 'appId', width: 120 },
  { title: '用户 ID', dataIndex: 'userId', width: 120 },
  { title: '类型', dataIndex: 'messageType', width: 90 },
  { title: '消息内容', dataIndex: 'message', width: 360 },
  { title: '创建时间', dataIndex: 'createTime', width: 180 },
  { title: '操作', key: 'action', width: 100, fixed: 'right' as const },
]

const data = ref<API.ChatHistory[]>([])
const total = ref(0)

const filterAppId = ref<string>('')
const filterUserId = ref<string>('')
const filterMessage = ref<string>('')
const filterMessageType = ref<string | undefined>(undefined)

const searchParams = reactive<API.ChatHistoryQueryRequest>({
  pageNum: 1,
  pageSize: 10,
  sortField: 'createTime',
  sortOrder: 'descend',
})

const buildQuery = (): API.ChatHistoryQueryRequest => {
  const q: API.ChatHistoryQueryRequest = {
    pageNum: searchParams.pageNum,
    pageSize: searchParams.pageSize,
    sortField: searchParams.sortField,
    sortOrder: searchParams.sortOrder,
  }
  const aid = filterAppId.value?.trim()
  const uid = filterUserId.value?.trim()
  if (aid) q.appId = Number(aid)
  if (uid) q.userId = Number(uid)
  if (filterMessageType.value) q.messageType = filterMessageType.value
  const msg = filterMessage.value?.trim()
  if (msg) q.message = msg
  return q
}

const fetchData = async () => {
  try {
    const res = await listAllChatHistoryByPageForAdmin(buildQuery())
    if (res.data.code === 0 && res.data.data) {
      data.value = res.data.data.records ?? []
      total.value = res.data.data.totalRow ?? 0
    } else {
      message.error('获取数据失败，' + (res.data.message ?? ''))
    }
  } catch (error) {
    console.error('获取数据失败：', error)
    message.error('获取数据失败')
  }
}

onMounted(() => {
  fetchData()
})

const pagination = computed(() => ({
  current: searchParams.pageNum ?? 1,
  pageSize: searchParams.pageSize ?? 10,
  total: total.value,
  showSizeChanger: true,
  showTotal: (t: number) => `共 ${t} 条`,
}))

const doTableChange = (page: { current: number; pageSize: number }) => {
  searchParams.pageNum = page.current
  searchParams.pageSize = page.pageSize
  fetchData()
}

const doSearch = () => {
  searchParams.pageNum = 1
  fetchData()
}

const deleteRecord = async (id: number | undefined) => {
  if (id == null) return
  try {
    const res = await remove1({ id })
    if (res.data === true) {
      message.success('删除成功')
      fetchData()
    } else {
      message.error('删除失败')
    }
  } catch (error) {
    console.error('删除失败：', error)
    message.error('删除失败')
  }
}
</script>

<style scoped>
#chatHistoryManagePage {
  padding: 24px;
  background: transparent;
  margin-top: 16px;
}

.message-cell {
  max-width: 340px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

:deep(.ant-table-tbody > tr > td) {
  vertical-align: middle;
}
</style>
