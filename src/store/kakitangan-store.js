import { create } from "zustand";
import axiosCustom from "../axios";
import Swal from "sweetalert2";

const useKakitanganStore = create((set) => ({
  kakitangans: [],

  // FETCH KAKITANGAN
  fetchKakitangans: async () => {
    try {
      const response = await axiosCustom.get(
        `tetapan-kriteria/kakitangan`
      );

      set({
        kakitangans: response.data,
      });
    } catch (error) {
      Swal.fire({
        icon: "success",
        title: "Berjaya",
        text: "Ralat dalam mengambil maklumat kakitangan:",
      });
    }
  },
  
  // CREATE KAKITANGAN
  createKakitangan: async (kakitanganInput, handleCloseCreateKakitangan) => {
    try {
      const response = await axiosCustom.post(
        `tetapan-kriteria/kakitangan`,
        kakitanganInput
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Berjaya",
          text: response.data.success, // Access the message from the backend response
        });
        
        handleCloseCreateKakitangan();
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response.data.error,
      });
    }
  },

  // UPDATE KAKITANGAN
  updateKakitangan: async (
    kakitanganId,
    kakitanganInput,
    handleCloseEditKakitangan,
    onUpdateSuccess
  ) => {
    try {
      const response = await axiosCustom.put(
        `tetapan-kriteria/kakitangan/${kakitanganId}`,
        kakitanganInput
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Berjaya",
          text: response.data.success, 
        });
        
        handleCloseEditKakitangan();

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

  // DELETE KAKITANGAN
  deleteKakitangan: async (kakitanganId) => {
    try {
      const response = await axiosCustom.delete(
        `tetapan-kriteria/kakitangan/${kakitanganId}`
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Berjaya",
          text: response.data.success,
        });

        set((state) => ({
          kakitangans: state.kakitangans.filter(
            (kakitangan) => kakitangan.id !== kakitanganId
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

export default useKakitanganStore;