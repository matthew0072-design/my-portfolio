export const useSmoothScroll = () => {
    const scrollToSection = (sectionId: string, offset: number = 80) => {
        // Remove # if present
        const id = sectionId.replace('#', '')
        const element = document.getElementById(id)

        if (element) {
            const elementPosition = element.getBoundingClientRect().top
            const offsetPosition = elementPosition + window.pageYOffset - offset

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            })
        }
    }

    return {
        scrollToSection
    }
}