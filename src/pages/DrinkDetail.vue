<template>
  <q-page padding>
     <div class="q-pa-md row items-start q-gutter-md">
    <q-card class="my-card">
      <q-card-section>
        {{ coctel.nombre }}
      </q-card-section>
       <q-card-section>
        <div class="coctel-img"> {{ coctel.img }}</div>
        <div class="text-h6">{{ coctel.precio }}</div>
        <div class="text-subtitle2">by John Doe</div>
      </q-card-section>
    </q-card>
  </div>
  </q-page>
</template>

<script setup>
defineProps(['coctel']);
defineEmits(['add']);


</script>
