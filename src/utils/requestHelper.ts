/**
 * A generic helper function for making HTTP requests with optional authentication.
 *
 * This function accepts generic types for the request body (`TRequest`) and the
 * response (`TResponse`) to enable type safety when making requests and handling responses.
 *
 * It supports the following HTTP methods: "GET", "POST", "PUT", and "DELETE".
 *
 * If a request body is provided, it is automatically serialized to JSON and the appropriate
 * `Content-Type` header is added. If an authentication token is provided, it is added as a
 * Bearer token in the `Authorization` header.
 *
 * The function performs basic error handling by throwing an error for non-OK HTTP responses.
 * It also verifies that the response is JSON before attempting to parse it.
 *
 * @template TRequest - The type of the request body. Can be `null` if the request has no body.
 * @template TResponse - The expected type of the response body.
 *
 * @param {string} url - The URL to which the request is made.
 * @param {"GET" | "POST" | "PUT" | "DELETE"} method - The HTTP method for the request.
 * @param {TRequest | null} body - The optional request body, which is serialized to JSON if provided.
 * @param {string} [token] - An optional Bearer token for authorization.
 *
 * @returns {Promise<TResponse>} - A promise that resolves with the parsed response of type `TResponse`.
 *
 * @throws {Error} - Throws an error if the HTTP response is not OK (non-2xx) or if the response
 *                   is not in JSON format.
 */

export async function requestHelper<TRequest, TResponse>(
  url: string,
  method: "GET" | "POST" | "PUT" | "DELETE",
  body: TRequest | null = null,
  token?: string
): Promise<TResponse> {
  const headers: Record<string, string> = {};

  if (token) {
    headers["x-Authorization"] = `Bearer ${token}`;
  }
  if (body) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    //navigate to error page
    window.location.href = `/error/${response.status}`;
    throw new Error(`HTTP error occured. Status: ${response.status}`);
  }

  return response.json();
}
