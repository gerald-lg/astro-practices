class Formatter {
  static formatDate(date: Date): string {
    return date.toLocaleDateString();
  }

  static formatTime(date: Date): string {
    return date.toLocaleTimeString();
  }
}
export default Formatter;