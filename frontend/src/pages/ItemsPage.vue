<script setup>
import { ref, onMounted } from "vue";
import { useQuasar } from "quasar";
import { useItemStore } from "@/stores/itemStore";

const $q = useQuasar();
const store = useItemStore();

const name = ref("");
const price = ref(0);

const columns = [
  { name: "name", label: "Name", field: "name", align: "left" },
  { name: "price", label: "Price", field: "price", align: "right" },
  { name: "actions", label: "", field: "actions", align: "right" },
];

onMounted(() => store.fetchItems());

const add = async () => {
  if (!name.value) return;
  try {
    await store.createItem({ name: name.value, price: Number(price.value) });
    name.value = "";
    price.value = 0;
  } catch (err) {
    $q.notify({ type: "negative", message: err.response?.data?.message || "Failed" });
  }
};

const remove = (row) => {
  $q.dialog({
    title: "Delete",
    message: `Delete "${row.name}"?`,
    cancel: true,
  }).onOk(() => store.deleteItem(row.id));
};
</script>

<template>
  <q-page class="q-pa-md">
    <div class="text-h5 q-mb-md">Items</div>

    <q-card flat bordered class="q-mb-md">
      <q-card-section class="row q-col-gutter-sm items-end">
        <q-input v-model="name" label="Name" outlined dense class="col" />
        <q-input
          v-model="price"
          type="number"
          label="Price"
          outlined
          dense
          class="col-3"
        />
        <q-btn color="primary" label="Add" icon="add" @click="add" />
      </q-card-section>
    </q-card>

    <q-table
      :rows="store.items"
      :columns="columns"
      row-key="id"
      :loading="store.loading"
      flat
      bordered
    >
      <template #body-cell-actions="props">
        <q-td :props="props">
          <q-btn
            flat
            dense
            round
            color="negative"
            icon="delete"
            @click="remove(props.row)"
          />
        </q-td>
      </template>
    </q-table>
  </q-page>
</template>
