<template>
  <div class="home">
    <div class="logout-row">
        <button @click="logout" class="logout-btn">Logout</button>
    </div>
      <h1>Posts</h1>

      <p v-if="error">{{ error }}</p>

      <p v-else-if="posts.length === 0">
          No posts available.
      </p>

      <div
          class="post"
          v-for="post in posts"
          :key="post.id"
          @click="openPost(post.id)">
          <p class="post-date">
              {{ formatDate(post.date) }}
          </p>

          <p class="post-body">
              {{ post.body }}
          </p>
      </div>
      <div class="buttons">
        <button @click="$router.push('/addpost')">
          Add Post
        </button>

        <button @click="deleteAllPosts">
          Delete All
        </button>
      </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView',

  data() {
      return {
          posts: [],
          error: ''
      };
  },

  methods: {

      async fetchPosts() {
          try {
              const response = await fetch(
                  'http://localhost:3000/api/posts',
                  {
                      credentials: 'include'
                  }
              );

              if (!response.ok) {
                  throw new Error('Failed to fetch posts');
              }

              this.posts = await response.json();
              this.error = '';
          } catch (err) {
              this.error = err.message;
          }
      },
      async deleteAllPosts() {
        if (!window.confirm('Are you sure you want to delete all posts?')) {
          return;
        }
        try {
          const response = await fetch(
            'http://localhost:3000/api/posts',
            {
                method: 'DELETE',
                credentials: 'include'
            }
          );

          if (!response.ok) {
            throw new Error('Failed to delete posts');
          }

          await this.fetchPosts();
        } catch (err) {
          this.error = err.message;
        }
      },

      formatDate(date) {
        return new Date(date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        });
      },

      async logout() {
        try {
            const response = await fetch('http://localhost:3000/auth/logout', {
            method: 'POST',
            credentials: 'include'
        });

        if (response.ok) {
        this.$router.push('/login');
      }
    } catch (error) {
      console.error('Error during logout:', error);
    }
  },

    openPost(id) {
      this.$router.push(`/posts/${id}`);
    }

  },

  mounted() {
      this.fetchPosts();
  }

};
</script>

<style scoped>
.home {
    max-width: 600px;
    margin: 20px auto;
    padding: 20px;
}

.post {
    background-color: #e0e0e0;
    border-radius: 10px;
    padding: 20px;
    margin-bottom: 15px;
    cursor: pointer;
    transition: background-color 0.2s;
}

.post:hover {
    background-color: #d3d3d3;
}

.post-date {
    text-align: right;
    font-size: 13px;
    color: #555;
    margin: 0 0 15px;
}

.post-body {
    text-align: left;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    margin: 0;
}

.buttons {
    display: flex;
    justify-content: center;
    gap: 15px;
    margin-top: 20px;
}

.buttons button {
    background-color: #9dbce0;
    color: #2c3e50;
    border: none;
    border-radius: 8px;
    padding: 10px 20px;
    font-size: 16px;
    cursor: pointer;
}

.buttons button:hover {
    background-color: #7fa6d3;
}
.logout-row {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.logout-btn {
  background-color: #9dbce0;
  color: #2c3e50;
  border: none;
  padding: 10px 30px;
  border-radius: 18px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: background-color 0.2s;
}

.logout-btn:hover {
  background-color: #7fa6d3;
}
</style>