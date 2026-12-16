import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import  articleData  from '../data/articles.json'
import  categoryData  from '../data/categories.json'
//import  commentData  from '../data/comments.json'
//import  userData  from '../data/users.json'


export const useBlogStore = defineStore('BlogStore', () => {

  //all data loaded
  const allArticles = ref(articleData.articles)
  const allCategories = ref(categoryData.categories)

  //state of search tab
  const searchQuery = ref('')
  const selectedCategory =ref(0)


  const filteredArticles = computed(() => {
    const query = searchQuery.value.toLowerCase().trim()

    return allArticles.value.filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(query)

      const matchesCategory = selectedCategory.value === 0 || article.category === selectedCategory.value

      return matchesSearch && matchesCategory
    })
  })

  function setSearchQuery(query) {
    searchQuery.value = query
  }

  function clearSearch() {
    searchQuery.value = ''
  }

  function getArticleById(id){
    return allArticles.value.find((a) => a.id === id)
  }

  function getCategoryName(categoryId) {
    const category = allCategories.value.find(
      category => category.id === categoryId
    )

    return category ? category.name : 'Unknown'
  }
  

  return { allArticles, getArticleById, searchQuery, filteredArticles, setSearchQuery, clearSearch, allCategories, selectedCategory, getCategoryName }
})
