import axios from 'axios';

// 创建axios实例
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 在发送请求之前添加token等认证信息
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    // 统一处理响应数据
    if (response.data.code === 0) {
      return response.data.data;
    } else {
      return Promise.reject(response.data.message);
    }
  },
  (error) => {
    // 统一处理错误
    if (error.response?.status === 401) {
      // 处理未授权
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// 患者管理API
export const patientsAPI = {
  // 获取患者列表
  getPatients: (params) => api.get('/patients', { params }),
  // 获取患者详情
  getPatient: (id) => api.get(`/patients/${id}`),
  // 添加患者
  addPatient: (data) => api.post('/patients', data),
  // 更新患者
  updatePatient: (id, data) => api.put(`/patients/${id}`, data),
  // 删除患者
  deletePatient: (id) => api.delete(`/patients/${id}`),
};

// 预约管理API
export const appointmentsAPI = {
  // 获取预约列表
  getAppointments: (params) => api.get('/appointments', { params }),
  // 获取预约详情
  getAppointment: (id) => api.get(`/appointments/${id}`),
  // 添加预约
  addAppointment: (data) => api.post('/appointments', data),
  // 更新预约
  updateAppointment: (id, data) => api.put(`/appointments/${id}`, data),
  // 删除预约
  deleteAppointment: (id) => api.delete(`/appointments/${id}`),
};

// 健康档案API
export const recordsAPI = {
  // 获取档案列表
  getRecords: (params) => api.get('/records', { params }),
  // 获取档案详情
  getRecord: (id) => api.get(`/records/${id}`),
  // 添加档案
  addRecord: (data) => api.post('/records', data),
  // 更新档案
  updateRecord: (id, data) => api.put(`/records/${id}`, data),
  // 删除档案
  deleteRecord: (id) => api.delete(`/records/${id}`),
};

// 统计数据API
export const statisticsAPI = {
  // 获取仪表盘统计
  getDashboardStats: () => api.get('/statistics/dashboard'),
  // 获取患者统计
  getPatientStats: () => api.get('/statistics/patients'),
  // 获取预约统计
  getAppointmentStats: () => api.get('/statistics/appointments'),
};

// 用户API
export const userAPI = {
  // 登录
  login: (data) => api.post('/auth/login', data),
  // 注册
  register: (data) => api.post('/auth/register', data),
  // 获取用户信息
  getProfile: () => api.get('/user/profile'),
  // 更新用户信息
  updateProfile: (data) => api.put('/user/profile', data),
  // 更改密码
  changePassword: (data) => api.put('/user/password', data),
};

export default api;
