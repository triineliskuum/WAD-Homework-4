<template>
    <div class="post-detail">
        <h1>A Post</h1>

        <p v-if="error" class="error">{{ error }}</p>

        <form v-else-if="loaded" @submit.prevent="updatePost">
            <div class="form-group">
                <label for="body">Body</label>

                <textarea
                    id="body"
                    v-model="body"
                    placeholder="body"
                    required
                ></textarea>
            </div>

            <div class="buttons">
                <button type="submit">Update</button>
                <button type="button" class="delete-btn" @click="deletePost">
                    Delete
                </button>
            </div>
        </form>
    </div>
</template>

<script>
export default {
    name: 'PostView',

    data() {
        return {
            body: '',
            error: '',
            loaded: false
        };
    },

    computed: {
        postId() {
            return this.$route.params.id;
        }
    },

    methods: {
        async fetchPost() {
            this.error = '';
            try {
                const response = await fetch(
                    `http://localhost:3000/api/posts/${this.postId}`,
                    {
                        credentials: 'include'
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || 'Failed to load post');
                }

                this.body = data.body;
                this.loaded = true;
            } catch (err) {
                this.error = err.message;
            }
        },

        async updatePost() {
            this.error = '';
            if (!this.body.trim()) {
                this.error = 'Post body is required';
                return;
            }

            try {
                const response = await fetch(
                    `http://localhost:3000/api/posts/${this.postId}`,
                    {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        credentials: 'include',
                        body: JSON.stringify({
                            body: this.body
                        })
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || 'Failed to update post');
                }

                this.$router.push('/');
            } catch (err) {
                this.error = err.message;
            }
        },

        async deletePost() {
            this.error = '';
            try {
                const response = await fetch(
                    `http://localhost:3000/api/posts/${this.postId}`,
                    {
                        method: 'DELETE',
                        credentials: 'include'
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || 'Failed to delete post');
                }

                this.$router.push('/');
            } catch (err) {
                this.error = err.message;
            }
        }
    },

    mounted() {
        this.fetchPost();
    }
};
</script>

<style scoped>
.post-detail {
    max-width: 500px;
    margin: 40px auto;
    padding: 30px;
    background-color: #e9efdc;
    border-radius: 15px;
}

.form-group {
    display: flex;
    align-items: center;
    gap: 20px;
    margin: 30px 0;
}

textarea {
    flex: 1;
    min-width: 0;
    min-height: 100px;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 8px;
    font-family: inherit;
    font-size: 16px;
    resize: vertical;
}

.buttons {
    display: flex;
    justify-content: center;
    gap: 20px;
}

button {
    background-color: #9dbce0;
    color: #2c3e50;
    border: none;
    border-radius: 18px;
    padding: 10px 28px;
    font-size: 16px;
    cursor: pointer;
}

button:hover {
    background-color: #7fa6d3;
}

.error {
    color: red;
}
</style>
