import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import  articleData  from '../data/articles.json'
import  categoryData  from '../data/categories.json'
import  commentData  from '../data/comments.json'


export const useBlogStore = defineStore('BlogStore', () => {

  const allArticles = ref(articleData.articles)
  const allCategories = ref(categoryData.categories)

  const comments = ref(loadFromStorage('comments', commentData.comments))

  function loadFromStorage(key, fallback) {
  try {
    const data = localStorage.getItem(key)

    if (data === null) {
      return fallback
    }

    return JSON.parse(data)
  } catch {
    return fallback
  }
}

  function getComments(articleId) {
    return comments.value.filter(comment => comment.article_id === Number(articleId)).sort((a, b) => new Date(b.date) - new Date(a.date))
  }

  function addComments(articleId, text) {
    if(text.trim() === '') return

    const newComment = {
      id: Date.now(),
      user_name: "user1",
      article_id: Number(articleId),
      text: text,
      likes: 0,
      date: new Date().toISOString().slice(0, 10)
    }

    comments.value.push(newComment)

    localStorage.setItem('comments', JSON.stringify(comments.value))
  }

  const likeCounts = ref(loadFromStorage('likeCounts', {}))
  const likedItems = ref(loadFromStorage('likedItems', []))

  function getLikeKey(type, id) {
    return type + ':' + id
  }

  function isLiked(type, id) {
    return likedItems.value.includes(getLikeKey(type, id))
  }

  function getLikeCount(type, id, initialCount = 0) {
    const key = getLikeKey(type, id)

    if (likeCounts.value[key] !== undefined) {
      return likeCounts.value[key]
    }

    return initialCount
  }

  function toggleLike(type, id, initialCount = 0) {
    const key = getLikeKey(type, id)
    const count = getLikeCount(type, id, initialCount)

    if (isLiked(type, id)) {
      likedItems.value = likedItems.value.filter(item => item !== key)
      likeCounts.value[key] = Math.max(0, count - 1)
    } else {
      likedItems.value.push(key)
      likeCounts.value[key] = count + 1
    }

    // local storage
    localStorage.setItem('likeCounts', JSON.stringify(likeCounts.value))
    localStorage.setItem('likedItems', JSON.stringify(likedItems.value))
  }

  const likedArticles = computed(() => {
    return allArticles.value.filter(article =>
      isLiked('article', article.id)
    )
  })

  // Search tab
  const searchQuery = ref('')
  const selectedCategory = ref(0)

  const filteredArticles = computed(() => {
    const query = searchQuery.value.toLowerCase().trim()

    return allArticles.value.filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(query)
      const matchesCategory = selectedCategory.value === 0 ||
        article.category === selectedCategory.value

      return matchesSearch && matchesCategory
    })
  })

  function setSearchQuery(query) {
    searchQuery.value = query
  }

  function clearSearch() {
    searchQuery.value = ''
  }

  function getArticleById(id) {
    return allArticles.value.find(article => article.id === id)
  }

  function getCategoryName(categoryId) {
    const category = allCategories.value.find(
      category => category.id === categoryId
    )

    return category ? category.name : 'Unknown'
  }

  const readArticles = ref(JSON.parse(localStorage.getItem('readArticles')) || [])

  function isRead(articleId){
    return readArticles.value.includes(articleId)
  }

  function markAsRead(articleId){
    if(!isRead(articleId)) {
      readArticles.value.push(articleId)

      localStorage.setItem('readArticles', JSON.stringify(readArticles.value))
    }
  }

  const isDarkMode = ref(localStorage.getItem('darkMode') === 'true')

  function toggleDarkMode() {
    isDarkMode.value = !isDarkMode.value
    localStorage.setItem('darkMode', isDarkMode.value)

    document.documentElement.classList.toggle('dark-mode', isDarkMode.value)
  }
  document.documentElement.classList.toggle('dark-mode', isDarkMode.value)


  return {
    allArticles,
    allCategories,
    getArticleById,
    getCategoryName,
    searchQuery,
    selectedCategory,
    filteredArticles,
    setSearchQuery,
    clearSearch,
    likeCounts,
    likedItems,
    likedArticles,
    isLiked,
    getLikeCount,
    toggleLike,
    comments,
    getComments,
    addComments,
    readArticles,
    isRead,
    markAsRead,
    isDarkMode,
    toggleDarkMode
  }
})
