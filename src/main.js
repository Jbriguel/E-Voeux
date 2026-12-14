//import './assets/main.css'
import './index.css'
import '@/assets/css/icones/icones.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
// Import the functions you need from the SDKs you need
// ... other firebase imports 

// import VueSocialSharing from '@/vue-social-sharing'
import VueSocialSharing from 'vue-social-sharing'




import App from './App.vue'
import router from './router'

const app = createApp(App)
//******************** */



// // used for the firestore refs
// const db = getFirestore(firebaseApp)

// // here we can export reusable database references
// export const visiteursRef = collection(db, 'visiteurs')
//***************** *********** */

app.use(createPinia())
app.use(router)
// app.use(analytics)
// default options config: { expires: '1d', path: '/', domain: '', secure: '', sameSite: 'Lax' }

app.use(VueSocialSharing);

app.mount('#app')