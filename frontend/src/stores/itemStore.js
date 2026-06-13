import { defineStore } from "pinia";
import { ref } from "vue";
import { api } from "@/boot/axios";

// Example feature store. Copy this pattern for new modules.
export const useItemStore = defineStore("item", () => {
  const items = ref([]);
  const loading = ref(false);

  const fetchItems = async (search = "") => {
    loading.value = true;
    try {
      const { data } = await api.get("/api/item", { params: { search } });
      items.value = data.data;
    } finally {
      loading.value = false;
    }
  };

  const createItem = async (payload) => {
    const { data } = await api.post("/api/item", payload);
    items.value.unshift(data.data);
    return data.data;
  };

  const deleteItem = async (id) => {
    await api.delete(`/api/item/${id}`);
    items.value = items.value.filter((i) => i.id !== id);
  };

  return { items, loading, fetchItems, createItem, deleteItem };
});
