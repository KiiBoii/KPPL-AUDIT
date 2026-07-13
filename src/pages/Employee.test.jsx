import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import EmployeeDashboard from "./Employee.jsx"; // Sesuaikan path jika file Employee.jsx ada di folder lain

// TRICK 1: Mocking react-chartjs-2 agar Jest tidak error saat merender grafik Canvas
jest.mock("react-chartjs-2", () => ({
  Bar: () => <div data-testid="mock-bar-chart">Bar Chart</div>,
  Doughnut: () => <div data-testid="mock-doughnut-chart">Doughnut Chart</div>,
  Line: () => <div data-testid="mock-line-chart">Line Chart</div>,
}));

// TRICK 2: Mocking fungsi window.alert bawaan browser karena kode Anda menggunakan alert()
beforeAll(() => {
  jest.spyOn(window, "alert").mockImplementation(() => {});
});

afterAll(() => {
  window.alert.mockRestore();
});

describe("Pengujian Fitur Employee Dashboard & Pengumuman", () => {
  
  test("Menampilkan metrik utama dan grafik dengan benar", () => {
    render(<EmployeeDashboard />);

    // Memastikan metrik utama muncul
    expect(screen.getByText("Total Karyawan")).toBeInTheDocument();
    expect(screen.getByText("1250")).toBeInTheDocument();
    expect(screen.getByText("Permintaan Cuti")).toBeInTheDocument();

    // Memastikan dummy chart virtual berhasil dirender
    expect(screen.getByTestId("mock-bar-chart")).toBeInTheDocument();
  });

  test("Membuka modal pengumuman baru ketika tombol 'Baru' diklik", () => {
    render(<EmployeeDashboard />);

    // Cari tombol "Baru" di bagian pengumuman
    const buttonBaru = screen.getByRole("button", { name: /baru/i });
    fireEvent.click(buttonBaru);

    // Pastikan modal muncul dengan mendeteksi judul modal
    expect(screen.getByRole("heading", { name: /buat pengumuman baru/i })).toBeInTheDocument();
  });

  test("Menampilkan alert jika form pengumuman disubmit kosong", () => {
    render(<EmployeeDashboard />);

    // Buka modal terlebih dahulu
    fireEvent.click(screen.getByRole("button", { name: /baru/i }));

    // Klik tombol kirim tanpa mengisi apapun
    const kirimButton = screen.getByRole("button", { name: /kirim pengumuman/i });
    fireEvent.click(kirimButton);

    // Memastikan window.alert dipanggil oleh kode komponen Anda
    expect(window.alert).toHaveBeenCalledWith("Judul dan Isi Pengumuman harus diisi!");
  });

  test("Berhasil menambahkan pengumuman baru ke dalam daftar", () => {
    render(<EmployeeDashboard />);

    // 1. Buka modal
    fireEvent.click(screen.getByRole("button", { name: /baru/i }));

    // 2. Isi form input
    const inputJudul = screen.getByPlaceholderText(/mis: pemberitahuan libur imlek/i);
    const inputIsi = screen.getByPlaceholderText(/tulis detail pengumuman di sini/i);

    fireEvent.change(inputJudul, { target: { value: "Info Lembur Akhir Pekan" } });
    fireEvent.change(inputIsi, { target: { value: "Diharapkan hadir bagi divisi IT." } });

    // 3. Kirim Form
    const kirimButton = screen.getByRole("button", { name: /kirim pengumuman/i });
    fireEvent.click(kirimButton);

    // 4. Pastikan pengumuman baru langsung muncul di daftar dashboard luar
    expect(screen.getByText("Info Lembur Akhir Pekan")).toBeInTheDocument();
  });
});