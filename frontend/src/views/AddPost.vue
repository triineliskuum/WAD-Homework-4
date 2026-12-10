<template>
    <div class="add-post">
        <h1>Add Post</h1>

        <form @submit.prevent="addPost">
            <div class="form-group">
                <label for="body">Body</label>

                <textarea
                    id="body"
                    v-model="body"
                    placeholder="body"
                    required
                ></textarea>
            </div>

            <p v-if="error" class="error">
                {{ error }}
            </p>

            <button type="submit">Add</button>
        </form>
    </div>
</template>

<script>
export default {
    name: 'AddPost',

    data() {
        return {
            body: '',
            error: ''
        };
    },

    methods: {
        async addPost() {
            if (!this.body.trim()) {
                this.error = 'Post body is required';
                return;
            }

            try {
                const response = await fetch(
                    'http://localhost:3000/api/posts',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        credentials: 'include',
                        body: JSON.stringify({
                            body: this.body
                        })
                    }
                );

                if (!response.ok) {
                    throw new Error('Failed to add post');
                }

                this.$router.push('/');
            } catch (err) {
                this.error = err.message;
            }
        }
    }
};
</script>

<style scoped>
.add-post {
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

button {
    background-color: #9dbce0;
    color: #2c3e50;
    border: none;
    border-radius: 8px;
    padding: 10px 25px;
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