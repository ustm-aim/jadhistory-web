import { create } from "zustand";
import ShowConfirmationDialog from "../pages/tetapan-kriteria/ShowConfirmationDialog";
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

  // Ketidakpatuhan
  // Handle create ketidakpatuhan
  handleCreateKetidapatuhan: async (data) => {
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
        "laporan-individu/ketidakpatuhan",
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
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response.data.error,
      });
    }
  },

  // Handle create ketidakpatuhan
  handleCreateKetidapatuhanNotisPeringatan: async (auditId, data) => {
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
        `laporan-individu/ketidakpatuhan/${auditId}/notis-peringatan`,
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
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response.data.error,
      });
    }
  },

  // Handle edit ketidakpatuhan
  handleEditLaporanIndividu: async (auditId, auditInput) => {
    try {
      const response = await axiosCustom.put(
        `laporan-individu/ketidakpatuhan/${auditId}`,
        auditInput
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
    }
  },

  // Handle delete ketidakpatuhan
  handleDeleteKetidakpatuhan: async (auditId) => {
    const confirmResult = await ShowConfirmationDialog();

    if (confirmResult.isConfirmed) {
      try {
        const response = await axiosCustom.delete(
          `laporan-individu/ketidakpatuhan/${auditId}`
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

  // Handle delete ketidakpatuhan notis peringatan
  handleDeleteKetidakpatuhanNotisPeringatan: async (auditPeringatanId) => {
    const confirmResult = await ShowConfirmationDialog();

    if (confirmResult.isConfirmed) {
      try {
        const response = await axiosCustom.delete(
          `laporan-individu/ketidakpatuhan/notis-peringatan/${auditPeringatanId}`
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

  // Risiko Tinggi
  // Handle create risiko tinggi
  handleCreateRisikoTinggi: async (data) => {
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
        "laporan-individu/risiko-tinggi",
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
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response.data.error,
      });
    }
  },

  // Handle create risiko tinggi notis peringatan
  handleCreateRisikoTinggiNotisPeringatan: async (risikoId, data) => {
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
        `laporan-individu/risiko-tinggi/${risikoId}/notis-peringatan`,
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
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: error.response.data.error,
      });
    }
  },

  // Handle edit risiko tinggi
  handleEditRisikoTinggi: async (laporanRisikoTinggiInput, risikoId) => {
    try {
      const response = await axiosCustom.put(
        `laporan-individu/risiko-tinggi/${risikoId}`,
        laporanRisikoTinggiInput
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
    }
  },

  // handle delete risiko tinggi
  handleDeleteRisikoTinggi: async (risikoId) => {
    const confirmResult = await ShowConfirmationDialog();

    if (confirmResult.isConfirmed) {
      try {
        const response = await axiosCustom.delete(
          `laporan-individu/risiko-tinggi/${risikoId}`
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

  // Handle delete risiko tinggi notis peringatan
  handleDeleteRisikoTinggiNotisPeringatan: async (auditPeringatanId) => {
    const confirmResult = await ShowConfirmationDialog();

    if (confirmResult.isConfirmed) {
      try {
        const response = await axiosCustom.delete(
          `laporan-individu/risiko-tinggi/notis-peringatan/${auditPeringatanId}`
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
