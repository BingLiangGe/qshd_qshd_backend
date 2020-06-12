import makeApi from './index'

const mockStr = "/mock"

export const api = {
    indexPanels: "/indexPanels", // 面板数据
    getBoxData: "/getBoxData", // 下拉框数据(全部城市和...)
    userOrderCard: "/userOrderCard",


    batteryStateData: "/batteryStateData", // 电池状态分布扇形图
    batteryStateList: "/batteryStateList", // 电池状态分布列表
    // batteryProvinceData: "/batteryProvinceData", // 电池地理分布图(省)
    // batteryCityData: "/batteryCityData", // 电池地理分布图(视)
    batteryCityList: "/batteryCityList", // 电池地理分布列表
    // cabinetCityData: "/cabinetCityData", // 电柜地理分布图
    cabinetCityList: "/cabinetCityList", // 电柜地理分布列表
    depreciation: "/depreciation", // 电池折旧分布
    faultBatteryData: "/faultBatteryData", // 故障电池趋势图

    getUserData: '/stat/statUserWidget/getDashBordSecond',
    getBriefData: '/stat/statUserWidget/getDashBordFirst',
    getSelectData: '/stat/statUserWidget/boxData',
    getDepreciation: '/stat/statUserWidget/depreciation/data',
    cabinetCityData: '/stat/statUserWidget/cabinet/data',
    batteryCityData: '/stat/statUserWidget/battery/list',
    batteryProvinceData: '/stat/statUserWidget/battery/province/list',
    getDashBordThird: '/stat/statUserWidget/getDashBordThird',
    getDashBordFourth: '/stat/statUserWidget/getDashBordFourth',
}

const services = makeApi(api)

const {
    indexPanels,
    getBoxData,
    batteryStateData,
    batteryStateList,
    batteryProvinceData,
    batteryCityList,
    cabinetCityData,
    cabinetCityList,
    depreciation,
    faultBatteryData,
    userOrderCard,

    getUserData,
    getBriefData,
    getSelectData,
    getDepreciation,
    batteryCityData,
    getDashBordThird,
    getDashBordFourth
} = services

export {
    indexPanels,
    getBoxData,
    batteryStateData,
    batteryStateList,
    batteryProvinceData,
    batteryCityList,
    cabinetCityData,
    cabinetCityList,
    depreciation,
    faultBatteryData,
    userOrderCard,

    getUserData,
    getBriefData,
    getSelectData,
    getDepreciation,
    batteryCityData,
    getDashBordThird,
    getDashBordFourth
}
export default services
