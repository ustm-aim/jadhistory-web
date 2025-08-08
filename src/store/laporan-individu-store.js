import { create } from "zustand";
import showConfirmationDialog from "../pages/tetapan-kriteria/showConfirmationDialog";
import axiosCustom from "../axios";
import Swal from "sweetalert2";

const useLaporanIndividuStore = create((set) => ({
  // Search
  linkClicked: false,
  setLinkClicked: (value) => set({ linkClicked: value }),

  validationErrors: null,
  setValidationErrors: (errors) => set({ validationErrors: errors }),
  
  searchResults: null,
  setSearchResults: (results) => set({ searchResults: results }),

  // Handle create kesalahan berulang
  handleCreateKesalahanBerulang: async (data) => {
    const formData = new FormData();

    // Append notisPeringatan (file + extra fields)
    data.notisPeringatan?.forEach((item, i) => {
      const fileList = item.notisPeringatan;

      if (fileList && fileList.length > 0) {
        formData.append(`notisPeringatan[${i}][notisPeringatanFile]`, fileList[0]);
      }

      formData.append(`notisPeringatan[${i}][tarikhSuratDikeluarkan]`, item.tarikhSuratDikeluarkan);
      formData.append(`notisPeringatan[${i}][peringkat]`, item.peringkat);
    });

    // Append other fields
    Object.entries(data).forEach(([key, value]) => {
      if (key !== "notisPeringatan") {
        formData.append(key, value);
      }
    });

    try {
      const response = await axiosCustom.post(
        "laporan-individu/kesalahan-berulang",
        formData,
        {
          headers: {
            // Override default to let browser set correct Content-Type with boundary
            "Content-Type": undefined,
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Berjaya",
        text: response.data.success,
      });
    } catch (error) {
      console.error(error.response?.data || error);
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response.data.error,
      });
    }
  },

  // handle
  handleEditLaporanIndividu: async (laporanIndividuInput, auditsId) => {
    try {
      const response = await axiosCustom.put(
        `laporan-individu/ketidakpatuhan-kakitangan/${auditsId}`,
        laporanIndividuInput
      );
      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Berjaya",
          text: response.data.success,
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response.data.error
      });
      console.log(error);
    }
  },

  // handle
  handleDeleteLaporanIndividu: async (auditId) => {
    const confirmResult = await showConfirmationDialog();

    if (confirmResult.isConfirmed) {
      try {
        const response = await axiosCustom.delete(
          `laporan-individu/ketidakpatuhan-kakitangan/${auditId}`
        );

        if (response.status === 200) {
          Swal.fire({
            icon: "success",
            title: "Berjaya",
            text: response.data.success,
          });
        }
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Gagal",
          text: error.response.data.error,
        });
      }
    }
  },
}));

export default useLaporanIndividuStore;
