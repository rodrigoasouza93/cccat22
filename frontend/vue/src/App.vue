<script setup lang="ts">
import { inject, ref } from "vue";
import type AccountGateway from "./AccountGateway";

const form = ref({
  name: "",
  email: "",
  document: "",
  password: "",
  accountId: "",
  message: ""
});
const accountGateway = inject("accountGateway") as AccountGateway;

async function signup() {
  const input = form.value;
  const output = await accountGateway.save(input);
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
