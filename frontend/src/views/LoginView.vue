<template>
    
    <div class="page-wrapper">
        <main class="signup-box">
            <form @submit.prevent="login">
                <div class="input-row">
                    <span class="label">Email</span>
                    <input type="email" name="email" required placeholder="Email" v-model="email">
                </div>
                
                <div class="input-row">
                    <span class="label">Password</span>
                    <input type="password" name="password" required placeholder="Password" v-model="password">
                </div>

                <p v-if="error" class="error-msg">{{ error }}</p>
                
                <div class="button-row">
                    <input type="submit" value="Login" class="login-btn">
                </div> <br>
                <span>Or</span> 
                <div class="button-row">
                    <router-link to="/signup" class="signup-btn">Signup</router-link>
                </div>

            </form>
        </main>
    </div>
</template>

<script>


export default {
    data() {
        return {
            email: '',
            password: '',
            error: ''
        }
    },
    methods: {
        async login() {
            this.error = '';
            try {
                const response = await fetch('http://localhost:3000/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify({
                        email: this.email,
                        password: this.password
                    })
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Login failed');
                }

                console.log('Login successful:', data);
                this.$router.push('/');

            } catch (error) {
                this.error = error.message;
            }
        }
    }
}
</script>

<style scoped>
.page-wrapper {
    padding: 50px 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    border-radius: 10px;
}

.signup-box {
    background-color: #e9ede4;
    padding: 40px;
    border-radius: 12px;
    width: 100%;
    max-width: 450px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.input-row {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
}

.label {
    width: 90px;
    font-weight: 500;
    color: #333333;
}

.input-row input {
    flex: 1;
    padding: 10px 15px;
    border: 1px solid #cccccc;
    border-radius: 20px;
    background-color: #ffffff;
    outline: none;
}

.button-row {
    display: flex;
    justify-content: center;
    margin-top: 30px;
}

.login-btn, .signup-btn {
    background-color: var(--btn-accent);
    color: #ffffff;
    border: none;
    padding: 10px 35px;
    border-radius: 18px;
    font-weight: bold;
    cursor: pointer;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    transition: background-color 0.2s;
    text-decoration: none;
}

.login-btn:hover, .signup-btn:hover {
    background-color: var(--btn-accent-hover);
}
.error-msg {
    color: #d9534f;
    text-align: center;
    margin-top: 10px;
    font-size: 0.9rem;
}
</style>