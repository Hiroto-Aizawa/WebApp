<template>
  <div class="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-bold text-center text-gray-900 mb-8">
      ユーザー登録
    </h2>
    
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <div>
        <label for="username" class="block text-sm font-medium text-gray-700">
          ユーザー名
        </label>
        <input
          id="username"
          v-model="form.username"
          type="text"
          required
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      
      <div>
        <label for="email" class="block text-sm font-medium text-gray-700">
          メールアドレス
        </label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          required
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      
      <div>
        <label for="password" class="block text-sm font-medium text-gray-700">
          パスワード
        </label>
        <input
          id="password"
          v-model="form.password"
          type="password"
          required
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      
      <div v-if="error" class="text-red-600 text-sm">
        {{ error }}
      </div>
      
      <div v-if="success" class="text-green-600 text-sm">
        登録が完了しました！ログインページへ移動してください。
      </div>
      
      <button
        type="submit"
        :disabled="loading"
        class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
      >
        <span v-if="loading">登録中...</span>
        <span v-else>登録</span>
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useMutation } from '@vue/apollo-composable'
import { CREATE_USER } from '@/graphql/mutations'

const form = ref({
  username: '',
  email: '',
  password: ''
})

const error = ref('')
const success = ref(false)

const { mutate: createUser, loading } = useMutation(CREATE_USER, {
  onCompleted: (data) => {
    if (data.createUser.success) {
      success.value = true
      form.value = { username: '', email: '', password: '' }
    } else {
      error.value = '登録に失敗しました'
    }
  },
  onError: (err) => {
    error.value = '登録に失敗しました'
  }
})

const handleSubmit = async () => {
  error.value = ''
  success.value = false
  try {
    await createUser(form.value)
  } catch (err) {
    error.value = '登録に失敗しました'
  }
}
</script>