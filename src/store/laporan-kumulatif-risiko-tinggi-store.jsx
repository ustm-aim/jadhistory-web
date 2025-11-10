import { create } from "zustand";
import axiosCustom from "../axios";
import { FaFilePdf } from "react-icons/fa";
import Swal from "sweetalert2";

const useLaporanKumulatifRisikoTinggiStore = create((set) => ({
  audits: [],
  columns: [
    {
      header: "Bil",
      accessorFn: (row, i) => i + 1,
      id: "index",
    },
    {
      header: "Tarikh Mesyuarat Penutup",
      accessorKey: "tarikhRisiko",
    },
    {
      header: "Wilayah",
      accessorKey: "wilayah.namaWilayah",
    },
    {
      header: "Cawangan",
      accessorKey: "cawangan.namaCawangan",
    },
    {
      header: "Jenis Audit",
      accessorKey: "jenis_audit.namaJenisAudit",
    },
    {
      header: "Skop Semakan",
      accessorKey: "skop_semakan.namaSkopSemakan",
    },
    {
      header: "ID Kakitangan",
      accessorKey: "kakitangan.idKakitangan",
    },
    {
      header: "Nama Kakitangan",
      accessorKey: "kakitangan.namaKakitangan",
    },
    {
      header: "Jawatan Kakitangan",
      accessorKey: "jawatan.namaJawatan",
    },
    {
      header: "Bahagian",
      accessorKey: "bahagian.namaBahagian",
    },
    {
      header: "Jabatan",
      accessorKey: "jabatan.namaJabatan",
    },
    {
      header: "Unit",
      accessorKey: "unit.namaUnit",
    },
    {
      header: "Penemuan/Perkara",
      accessorKey: "penemuanPerkara",
    },
    {
      header: "Tarikh Surat Dikeluarkan",
      cell: ({ row }) => {
        const peringatans = row.original.risiko_peringatans || [];

        if (peringatans.length === 0) {
          return "N/A";
        }

        return (
          <div className="flex flex-col gap-1">
            {peringatans.map((peringatan, index) => (
              <div key={index}>
                <span>[{index + 1}] </span>
                {peringatan.tarikhSuratDikeluarkan || "N/A"}
              </div>
            ))}
          </div>
        );
      },
    },
    {
      header: "Peringkat",
      cell: ({ row }) => {
        const peringatans = row.original.risiko_peringatans || [];

        if (peringatans.length === 0) {
          return <div>N/A</div>;
        }

        return (
          <div className="flex flex-col gap-1">
            {peringatans.map((peringatan, index) => (
              <div key={index} className="border-b border-gray-300 pb-1">
                <span>[{ index + 1}] </span>

                {peringatan.peringkat || "N/A"}
              </div>
            ))}
          </div>
        );
      },
    },
    {
      header: "Notis Peringatan",
      cell: ({ row }) => {
        const files = row.original.risiko_peringatans || [];
          const baseURL = "http://jad1.aim.gov.my/storage";

        if (files.length === 0) {
          return <div>N/A</div>;
        }

        return (
          <div className="flex flex-col gap-1">
            {files.map((file, index) => (
              <div key={index} className="border-b border-gray-300 pb-1">
                <span>[{ index + 1}] </span>

                {file.notisPeringatanPath ? (
                  <a
                    href={`${baseURL}/${file.notisPeringatanPath
                      .replace(/^storage[\\/]/, "")
                      .replace(/\\/g, "/")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    <FaFilePdf size={30} /> <br></br>
                    
                    {file.notisPeringatanFile || "N/A"}
                  </a>
                ) : (
                  <span>N/A</span>
                )}
              </div>
            ))}
          </div>
        );
      },
    },
  ],

  // FETCH AUDITS FOR LAPORAN
  fetchAudits: async () => {
    try {
      const response = await axiosCustom.get(
        `/laporan-kumulatif/risiko-tinggi`
      );

      set({
          audits: response.data,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: "Ralat dalam mengambil maklumat kakitangan",
      });
    }
  },
}));

export default useLaporanKumulatifRisikoTinggiStore;