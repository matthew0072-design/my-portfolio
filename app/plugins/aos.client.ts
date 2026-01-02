// plugins/aos.client.ts
import AOS from 'aos'
import 'aos/dist/aos.css'

export default defineNuxtPlugin((nuxtApp) => {
    if (import.meta.client) {
        nuxtApp.hook('app:mounted', () => {
            AOS.init({
                duration: 800,
                easing: 'ease-in-out',
                once: true,
                mirror: false,
                offset: 100,
                disable: false,
                startEvent: 'DOMContentLoaded',
            })
        })

        // Refresh AOS on route change
        nuxtApp.hook('page:finish', () => {
            AOS.refresh()
        })
    }
})