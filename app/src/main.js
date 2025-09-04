import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import { apolloClient } from './graphql/apollo'
import { DefaultApolloClient } from '@vue/apollo-composable'
import './style.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.provide(DefaultApolloClient, apolloClient)

app.mount('#app')