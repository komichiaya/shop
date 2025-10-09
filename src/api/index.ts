import { http } from './ajax'
export const login = <T>(data: { email: string; password: string }) => {
  return http.post<T>('/auth/login', data)
}
export const register = <T>(data: { email: string; password: string; name: string }) => {
  return http.post<T>('/auth/register', data)
}
export const getAuthInfo = <T>() => {
  return http.get<T>('/auth/profile', {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
    },
  })
}
export const userAddCart = <T>(data: { productId: string; quantity: string }) => {
  return http.post<T>('/carts', data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
    },
  })
}
export const userCart = <T>() => {
  return http.get<T>('/carts/my', {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
    },
  })
}
export const removeCartItem = <T>(id: string) => {
  return http.delete<T>(`/carts/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
    },
  })
}
export const updateCartItem = <T>(id: string, data: { quantity: string }) => {
  return http.patch<T>(`/carts/${id}`, data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
    },
  })
}
export const getProducts = <T>(data: productsApi) => {
  return http.get<T>('/products', {
    params: data,
  })
}
export const getProductDetail = <T>(id: string) => {
  return http.get<T>(`/products/${id}`)
}
export const getCategories = <T>() => {
  return http.get<T>('/categories')
}
export const getCategoriesById = <T>(id: string) => {
  return http.get<T>(`/categories/${id}`)
}
export const getCarouselList = <T>() => {
  return http.get<T>('/carousel')
}
export const submitAllCartProducts = <T>() => {
  return http.post<T>(
    '/orders/checkout',
    {},
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
      },
    },
  )
}
export const submitCartProduct = <T>(ids: string[], addressId: string) => {
  return http.post<T>(
    '/orders/checkout/selective',
    { productIds: ids, addressId },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
      },
    },
  )
}
export const getUserAllOrder = <T>() => {
  return http.get<T>('/orders/my', {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
    },
  })
}

export const getOneOrderDetail = <T>(id: string) => {
  return http.get<T>(`/orders/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
    },
  })
}
export const getUserAddressList = <T>() => {
  return http.get<T>('/addresses', {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
    },
  })
}
export const updateUserAddress = <T>(id: string) => {
  return http.patch<T>(
    `/addresses/${id}`,
    {
      isDefault: true,
    },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
      },
    },
  )
}
export const delUserOneAddress = <T>(id: string) => {
  return http.delete<T>(`/addresses/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
    },
  })
}
export const pay = <T>(id: string, paymentMethod: string) => {
  return http.post<T>(
    `/orders/pay`,
    { orderId: id, paymentMethod },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
      },
    },
  )
}
