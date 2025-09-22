import { create } from "zustand";
import axiosCustom from "../axios";
import Swal from "sweetalert2";

const useBahagianStore = create((set) => ({
  bahagians: [],

  // FETCH BAHAGIAN
  fetchBahagians: async () => {
    try {
      const response = await axiosCustom.get(
        `tetapan-kriteria/bahagian`
      );

      set({
        bahagians: response.data,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: "Ralat dalam mengambil maklumat bahagian",
      });
    }
  },

  // CREATE BAHAGIAN
  createBahagian: async (bahagianInput, handleCloseCreateBahagian) => {
    try {
      const response = await axiosCustom.post(
        `tetapan-kriteria/bahagian`,
        bahagianInput
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Berjaya",
          text: response.data.success, // Access the message from the backend response
        });

        handleCloseCreateBahagian();
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response.data.error,
      });
    }
  },

  // UPDATE BAHAGIAN
  updateBahagian: async (
    bahagianId,
    bahagianInput,
    handleCloseEditBahagian,
    onUpdateSuccess
  ) => {
    try {
      const response = await axiosCustom.put(
        `tetapan-kriteria/bahagian/${bahagianId}`,
        bahagianInput
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Berjaya",
          text: response.data.success,
        });

        handleCloseEditBahagian();

        onUpdateSuccess();
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response.data.error,
      });
    }
  },

  // DELETE BAHAGIAN
  deleteBahagian: async (bahagianId) => {
    try {
      const response = await axiosCustom.delete(
        `tetapan-kriteria/bahagian/${bahagianId}`
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Berjaya",
          text: response.data.success,
        });

        set((state) => ({
          bahagians: state.bahagians.filter(
            (bahagian) => bahagian.id !== bahagianId
          ),
        }));
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response.data.error,
      });
    }
  },
}));

export default useBahagianStore;