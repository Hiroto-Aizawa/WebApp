<template>
  <div class="text-center">
    <h1 class="text-4xl font-bold text-gray-900 mb-8">
      Welcome to Web App
    </h1>
    <p class="text-lg text-gray-600 mb-8">
      Django GraphQL + Vue 3 のWebアプリケーション
    </p>
    
    <div class="bg-white shadow-md rounded-lg p-6 max-w-md mx-auto">
      <h2 class="text-2xl font-semibold mb-4">GraphQL接続テスト</h2>
      
      <div v-if="loading" class="text-blue-600">
        データを読み込み中...
      </div>
      
      <div v-else-if="error" class="text-red-600">
        エラー: {{ error.message }}
      </div>
      
      <div v-else-if="users" class="text-green-600">
        ユーザー数: {{ users.length }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useQuery } from '@vue/apollo-composable'
import { GET_USERS } from '@/graphql/queries'

const { result, loading, error } = useQuery(GET_USERS)

const users = computed(() => result.value?.users ?? [])
</script>