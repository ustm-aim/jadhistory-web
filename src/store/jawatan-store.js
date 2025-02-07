import { create } from "zustand";
import axiosCustom from "../axios";
import Swal from "sweetalert2";

const useJawatanStore = create((set) => ({
    jawatans: [],

    // fetch data from jawatans table
    fetchJawatans: async () => {
        try {
            const response = await axiosCustom.get(
                `tetapan-kriteria/jawatan`
            );
            set({
                jawatans: response.data,
            });
        } catch (error) {
            console.error('Ralat dalam mengambil maklumat jawatan:', error);
        }
    },

    // create a new data in jawatans table
    createJawatan: async (jawatanInput, handleCloseCreateJawatan) => {
        try {
            const response = await axiosCustom.post(
                `tetapan-kriteria/jawatan`,
                jawatanInput
            );

            if (response.status === 200) {
                Swal.fire({
                    icon: 'success',
                    title: 'Berjaya',
                    text: response.data.success,
                });
                console.log('Jawatan berjaya ditambah');
                handleCloseCreateJawatan();
            }
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: error.response.data.error,
            });
        }
    },

    // update an existing data inside of the jawatans table
    updateJawatan: async (
        jawatanId,
        jawatanInput,
        handleCloseEditJawatan,
        onUpdateSuccess
    ) => {
        try {
            const response = await axiosCustom.put(
                `tetapan-kriteria/jawatan/${jawatanId}`,
                jawatanInput
            );

            if(response.status === 200) {
                Swal.fire({
                    icon: 'success',
                    title: 'Berjaya',
                    text: response.data.success,
                });
                console.log('Jawatan berjaya dikemaskini');
                handleCloseEditJawatan();
                onUpdateSuccess();
            }
        } catch (error) {
            Swal.fire ({
                icon: 'error',
                title: 'Gagal',
                text: error.response.data.error,
            });
        } 
    },

    // to delete an exisiting data from jawatan table
    deleteJawatan: async (jawatanId) => {
        try {
            const response = await axiosCustom.delete(
                `tetapan-kriteria/jawatan/${jawatanId}`
            );

            if (response.status === 200) {
                Swal.fire ({
                    icon: 'success',
                    title: 'Berjaya',
                    text: response.data.success,
                });

                set((state) => ({
                    jawatans: state.jawatans.filter(
                        (jawatan) => jawatan.id !== jawatanId
                    ),
                }));
            }
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: error.response.data.error,
            });
        }
    },
}));

export default useJawatanStore;