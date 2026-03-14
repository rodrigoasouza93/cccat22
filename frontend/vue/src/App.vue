<script setup lang="ts">
import { ref } from "vue";

const form = ref({
  name: "",
  email: "",
  document: "",
  password: "",
  accountId: "",
  message: ""
});

async function signup() {
  const input = form.value;
  const response = await fetch("http://localhost:3000/signup", {
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(input)
  });
  const output = await response.json();
  if (output.accountId) {
    form.value.accountId = output.accountId;
    form.value.message = "success"
  } else {
    form.value.message = output.message;
  }
}
</script>

<template>
  <div>
    <div>
      <input class="input-name" v-model="form.name" type="text" placeholder="Name">
    </div>
    <div>
      <input class="input-email" v-model="form.email" type="text" placeholder="Email">
    </div>
    <div>
      <input class="input-document" v-model="form.document" type="text" placeholder="Document">
    </div>
    <div>
      <input class="input-password" v-model="form.password" type="text" placeholder="Password">
    </div>
    <button class="button-signup" @click="signup()">Signup</button>
    <span class="span-account-id">{{ form.accountId }}</span>
    <span class="span-message">{{ form.message }}</span>
  </div>
</template>

<style scoped></style>
