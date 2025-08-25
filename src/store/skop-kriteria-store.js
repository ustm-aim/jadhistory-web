import { create } from "zustand";
import axiosCustom from "../axios";
import Swal from "sweetalert2";

const useSkopKriteriaStore = create((set) => ({
  skopKriterias: [],
  namaSkopSemakanOptions: [],

  // FETCH SKOP KRITERIA
  fetchSkopKriterias: async () => {
    try {
      const response = await axiosCustom.get(
        `tetapan-kriteria/skop-kriteria`
      );

      set({
        skopKriterias: response.data,
      });
    } catch (error) {
      Swal.fire({
        icon: "success",
        title: "Berjaya",
        text: "Ralat dalam mengambil maklumat skop kriteria",
      });
    }
  },

  // FETCH SKOP SEMAKAN OPTIONS
  fetchSkopSemakans: async () => {
    try {
      const response = await axiosCustom.get(
        `tetapan-kriteria/skop-semakan/display-skop-semakan`
      );

      if (Array.isArray(response.data)) {
        set({
          namaSkopSemakanOptions: response.data.map((skopSemakan) => ({
            value: skopSemakan.id,
            label: skopSemakan.namaSkopSemakan,
          })),
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "success",
        title: "Berjaya",
        text: "Ralat dalam mengambil maklumat skop semakan",
      });
    }
  },

  // CREATE SKOP KRITERIA
  createSkopKriteria: async (skopKriteriaInput, handleCloseCreateSkopKriteria) => {
    try {
      const response = await axiosCustom.post(
        `tetapan-kriteria/skop-kriteria`,
        skopKriteriaInput
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Berjaya",
          text: response.data.success,
        });
        
        handleCloseCreateSkopKriteria();
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response.data.error,
      });
    }
  },

  // UPDATE SKOP KRITIERIA
  updateSkopKriteria: async (skopKriteriaId, skopKriteriaInput, handleCloseEditSkopKriteria, onUpdateSuccess) => {
    try {
      const response = await axiosCustom.put(
        `tetapan-kriteria/skop-kriteria/${skopKriteriaId}`,
        skopKriteriaInput
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Berjaya",
          text: response.data.success,
        });
        
        handleCloseEditSkopKriteria();
        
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

  // DELETE SKOP KRITERIA
  deleteSkopKriteria: async (skopKriteriaId) => {
    try {
      const response = await axiosCustom.delete(
        `tetapan-kriteria/skop-kriteria/${skopKriteriaId}`
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Berjaya",
          text: response.data.success, 
        });

        set((state) => ({
          skopKriterias: state.skopKriterias.filter(
            (skopKriteria) => skopKriteria.id !== skopKriteriaId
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

export default useSkopKriteriaStore;
