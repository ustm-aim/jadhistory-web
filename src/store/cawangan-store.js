import { create } from "zustand";
import axiosCustom from "../axios";
import Swal from "sweetalert2";

const useCawanganStore = create((set) => ({
  cawangans: [],
  namaWilayahOptions: [],

  // FETCH CAWANGAN
  fetchCawangans: async () => {
    try {
      const response = await axiosCustom.get(
        `tetapan-kriteria/cawangan`
      );

      set({
        cawangans: response.data,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: "Ralat dalam mengambil maklumat cawangan",
      });
    }
  },

  // FETCH WILAYAH OPTIONS
  fetchWilayahs: async () => {
    try {
      const response = await axiosCustom.get(
        `tetapan-kriteria/wilayah/display-wilayah`
      );

      if (Array.isArray(response.data)) {
        set({
          namaWilayahOptions: response.data.map((wilayah) => ({
            value: wilayah.id,
            label: wilayah.namaWilayah,
          })),
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: "Ralat dalam mengambil maklumat wilayah",
      });
    }
  },

  // CREATE CAWANGAN
  createCawangan: async (cawanganInput, handleCloseCreateCawangan) => {
    try {
      const response = await axiosCustom.post(
        `tetapan-kriteria/cawangan`,
        cawanganInput
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Berjaya",
          text: response.data.success,
        });
        
        handleCloseCreateCawangan();
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response.data.error,
      });
    }
  },

  // UPDATE CAWANGAN
  updateCawangan: async (cawanganId, cawanganInput, handleCloseEditCawangan, onUpdateSuccess) => {
    try {
      const response = await axiosCustom.put(
        `tetapan-kriteria/cawangan/${cawanganId}`,
        cawanganInput
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Berjaya",
          text: response.data.success,
        });

        handleCloseEditCawangan();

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

  // DELETE CAWANGAN
  deleteCawangan: async (cawanganId) => {
    try {
      const response = await axiosCustom.delete(
        `tetapan-kriteria/cawangan/${cawanganId}`
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Berjaya",
          text: response.data.success, 
        });

        set((state) => ({
          cawangans: state.cawangans.filter(
            (cawangan) => cawangan.id !== cawanganId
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

export default useCawanganStore;
