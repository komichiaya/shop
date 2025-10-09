<template>
  <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
    <el-form-item label="Email" prop="email">
      <el-input v-model="form.email" autocomplete="off" />
    </el-form-item>
    <el-form-item label="Password" prop="password">
      <el-input v-model="form.password" type="password" autocomplete="off" />
    </el-form-item>
    <el-form-item label="Name" prop="name" v-if="type === 'register'">
      <el-input v-model="form.name" autocomplete="off" />
    </el-form-item>
    <el-form-item>
      <el-button
        type="success"
        @click="submitForm()"
        style="width: 100%"
        size="large"
        :loading="loading"
      >
        {{ type === 'register' ? 'Register' : 'Login' }}
      </el-button>
    </el-form-item>
  </el-form>
</template>
<script lang="ts" setup>
import { useUserStore } from '@/stores/User'
import { ElMessage } from 'element-plus'
import { reactive, ref, type PropType } from 'vue'
import { useRouter } from 'vue-router'
const userStore = useUserStore()
const props = defineProps({
  type: {
    type: String as PropType<'login' | 'register'>,
    default: 'login',
  },
})
const loading = ref(false)
const form = reactive({
  email: '',
  password: '',
  name: '',
})
console.log(props.type === 'register')
const rules = ref({
  email: [{ required: true, message: '请输入邮箱', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  name: [{ required: props.type === 'register', message: '请输入昵称', trigger: 'blur' }],
})
const router = useRouter()
const formRef = ref()
const submitForm = () => {
  loading.value = true
  formRef.value.validate(async (valid: unknown) => {
    if (valid) {
      if (props.type === 'register') {
        const res = await userStore.authRegister({
          email: form.email,
          password: form.password,
          name: form.name,
        })
        if (res === 200) {
          ElMessage.success('注册成功')
          router.push({
            path: '/login',
            query: {
              type: 'login',
            },
          })
        }
      } else {
        const res = await userStore.authLogin({
          email: form.email,
          password: form.password,
        })
        if (res === 200) {
          ElMessage.success('登录成功')
          router.push({
            path: '/',
          })
        }
      }
      loading.value = false
    } else {
      loading.value = false
      console.log('error submit!!')
      return false
    }
  })
}
</script>
<style scoped>
.btn {
  display: flex;
  justify-content: flex-end;
  text-align: center;
}
</style>
