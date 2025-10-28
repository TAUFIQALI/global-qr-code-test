import axios, { AxiosError, AxiosResponse } from 'axios'
import ResponseInterface, {
  ErrorResponseInterface
} from '../../interface/response.interface'
import { getCookie } from '../../helpers/Cookie'

const accessToken = import.meta.env.VITE_APP_ACCESS_TOKEN
if (!accessToken) throw Error('Access token not found in process env!')

// ## handle http request response
const responseBody = <T>(response: AxiosResponse<T>) => {
  return response.data
}

// ## handle http request error
const errorResponseBody = (error: AxiosError<ErrorResponseInterface>) => {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    return error.response.data
  } else if (error.request) {
    console.log('Error: axios ', error.request)
    throw Error(error.request)
  } else {
    console.log('Error: axios ', error.message)
    throw Error(error.request)
  }
}

const httpRequest = {
  get: <T>(url = '', params = {}) =>
    axios
      .get<ResponseInterface<T>>(url, {
        params: params,
        headers: {
          Authorization: `Bearer ${getCookie(accessToken)}`
        }
      })
      .then(responseBody)
      .catch(errorResponseBody),

  post: <T>(url = '', body = {}) =>
    axios
      .post<ResponseInterface<T>>(url, body, {
        headers: {
          Authorization: `Bearer ${getCookie(accessToken)}`
        }
      })
      .then(responseBody)
      .catch(errorResponseBody),

  put: <T>(url = '', body = {}) =>
    axios
      .put<ResponseInterface<T>>(url, body, {
        headers: {
          Authorization: `Bearer ${getCookie(accessToken)}`
        }
      })
      .then(responseBody)
      .catch(errorResponseBody),

  delete: <T>(url = '', params = {}, body = {}) =>
    axios
      .delete<ResponseInterface<T>>(url, {
        data: body,
        params: params,
        headers: {
          Authorization: `Bearer ${getCookie(accessToken)}`
        }
      })
      .then(responseBody)
      .catch(errorResponseBody)
}

export default httpRequest
