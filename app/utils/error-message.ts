/** The text to show for anything thrown: a `PluggieError` carries a readable message. */
export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong";
}
