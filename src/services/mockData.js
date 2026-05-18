// 模拟数据 - 用于开发测试

// 患者数据
export const mockPatients = [
  {
    id: '1',
    name: '李小明',
    age: 25,
    gender: '男',
    phone: '13800138001',
    department: '内科',
    doctor: '张医生',
    status: '已就诊',
  },
  {
    id: '2',
    name: '王小红',
    age: 32,
    gender: '女',
    phone: '13800138002',
    department: '儿科',
    doctor: '李医生',
    status: '待就诊',
  },
  {
    id: '3',
    name: '赵大伟',
    age: 45,
    gender: '男',
    phone: '13800138003',
    department: '外科',
    doctor: '王医生',
    status: '已就诊',
  },
  {
    id: '4',
    name: '陈小花',
    age: 28,
    gender: '女',
    phone: '13800138004',
    department: '妇科',
    doctor: '刘医生',
    status: '已取消',
  },
  {
    id: '5',
    name: '刘建国',
    age: 56,
    gender: '男',
    phone: '13800138005',
    department: '骨科',
    doctor: '周医生',
    status: '待就诊',
  },
];

// 预约数据
export const mockAppointments = [
  {
    id: '1',
    patient: '李小明',
    department: '内科',
    doctor: '张医生',
    date: '2026-05-18',
    time: '09:30',
    status: '已完成',
  },
  {
    id: '2',
    patient: '王小红',
    department: '儿科',
    doctor: '李医生',
    date: '2026-05-18',
    time: '10:15',
    status: '待就诊',
  },
  {
    id: '3',
    patient: '赵大伟',
    department: '外科',
    doctor: '王医生',
    date: '2026-05-18',
    time: '11:00',
    status: '待就诊',
  },
  {
    id: '4',
    patient: '陈小花',
    department: '妇科',
    doctor: '刘医生',
    date: '2026-05-18',
    time: '14:00',
    status: '已取消',
  },
  {
    id: '5',
    patient: '刘建国',
    department: '骨科',
    doctor: '周医生',
    date: '2026-05-19',
    time: '08:45',
    status: '待就诊',
  },
];

// 健康档案数据
export const mockRecords = [
  {
    id: '1',
    patient: '李小明',
    type: '检查报告',
    doctor: '张医生',
    date: '2026-05-15',
    status: '已归档',
  },
  {
    id: '2',
    patient: '王小红',
    type: '病历记录',
    doctor: '李医生',
    date: '2026-05-16',
    status: '已归档',
  },
  {
    id: '3',
    patient: '赵大伟',
    type: '检查报告',
    doctor: '王医生',
    date: '2026-05-17',
    status: '待审核',
  },
  {
    id: '4',
    patient: '陈小花',
    type: '用药记录',
    doctor: '刘医生',
    date: '2026-05-17',
    status: '已归档',
  },
  {
    id: '5',
    patient: '刘建国',
    type: '检查报告',
    doctor: '周医生',
    date: '2026-05-18',
    status: '已归档',
  },
];

// 统计数据
export const mockStatistics = {
  totalPatients: 1234,
  todayAppointments: 32,
  pendingTasks: 15,
  healthRecords: 987,
  patientTrend: 12.5,
  appointmentTrend: 5.3,
  taskTrend: -2.1,
  recordTrend: 8.7,
};

// 医生数据
export const mockDoctors = [
  { id: '1', name: '张医生', department: '内科', title: '主任医师' },
  { id: '2', name: '李医生', department: '儿科', title: '副主任医师' },
  { id: '3', name: '王医生', department: '外科', title: '主治医师' },
  { id: '4', name: '刘医生', department: '妇科', title: '副主任医师' },
  { id: '5', name: '周医生', department: '骨科', title: '主任医师' },
];

// 科室数据
export const mockDepartments = [
  { id: '1', name: '内科' },
  { id: '2', name: '外科' },
  { id: '3', name: '儿科' },
  { id: '4', name: '妇科' },
  { id: '5', name: '骨科' },
  { id: '6', name: '耳鼻喉科' },
  { id: '7', name: '眼科' },
  { id: '8', name: '口腔科' },
];
