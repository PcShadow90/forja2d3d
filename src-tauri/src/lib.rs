// Ponto de entrada nativo mínimo: não expõe shell, filesystem ou hardware.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("erro ao executar a aplicação Tauri");
}
