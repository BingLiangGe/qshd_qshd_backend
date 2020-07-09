import React from 'react'
import PropTypes from 'prop-types'
import { Router } from 'dva/router'
import App from './routes/app'
import Login from './routes/login'


const registerModel = (app, model) => {
    if (!(app._models.filter(m => m.namespace === model.namespace).length === 1)) {
        app.model(model)
    }
}

let pathChange = false

const Routers = ({ history, app }) => {
    const routes = [
        {
            path: '/login',
            component: Login
        },
        {
            path: '/',
            component: App,
            getIndexRoute(nextState, cb) {
                pathChange = false
                require.ensure([], require => {
                    registerModel(app, require('./models/flexDashboard'))
                    if (!pathChange) {
                        cb(null, require('./routes/flexDashboard'))
                    }
                }, 'flexDashboard')
            },
            childRoutes: [
                {
                    path: 'dashboard',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/dashboard'))
                            if (!pathChange) {
                                cb(null, require('./routes/dashboard'))
                            }
                        }, 'dashboard')
                    }
                },
                {
                    path: 'flexDashboard',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/flexDashboard'))
                            if (!pathChange) {
                                cb(null, require('./routes/flexDashboard'))
                            }
                        }, 'flexDashboard')
                    }
                },
                {
                    path: 'accountDetails',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/accountDetails'))
                            if (!pathChange) {
                                cb(null, require('./routes/accountDetails'))
                            }
                        }, 'accountDetails')
                    }
                },
                {
                    path: 'accountDetails/add',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/sysRole'))
                            registerModel(app, require('./models/accountDetails'))
                            registerModel(app, require('./models/shareBenefitRule'))
                            if (!pathChange) {
                                cb(null, require('./routes/accountDetails/add'))
                            }
                        }, 'accountDetails')
                    }
                },
                {
                    path: '/accountDetails/add/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/sysRole'))
                            registerModel(app, require('./models/accountDetails'))
                            registerModel(app, require('./models/shareBenefitRule'))
                            if (!pathChange) {
                                cb(null, require('./routes/accountDetails/add'))
                            }
                        }, 'accountDetails')
                    }
                },
                {
                    path: 'accountDetails/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/shareBenefitRule'))
                            registerModel(app, require('./models/deviceLaunchArea'))
                            registerModel(app, require('./models/sysRole'))
                            registerModel(app, require('./models/accountDetails'))
                            registerModel(app, require('./models/employeeList'))
                            if (!pathChange) {
                                cb(null, require('./routes/accountDetails/detail'))
                            }
                        }, 'accountDetails')
                    }
                },
                // {//企业管理>账号信息管理页面
                //   path: 'accountMessageDetails',
                //   getComponent(nextState, cb) {
                //     pathChange = false;
                //     require.ensure([], require => {
                //       registerModel(app, require('./models/accountMessageDetails'));
                //       if (!pathChange) {
                //         cb(null, require('./routes/accountMessageDetails'));
                //       }
                //     }, 'accountMessageDetails');
                //   },
                // },
                {
                    path: 'accountMessageDetails/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/shareBenefitRule'))
                            registerModel(app, require('./models/deviceLaunchArea'))
                            registerModel(app, require('./models/sysRole'))
                            registerModel(app, require('./models/accountMessageDetails'))
                            if (!pathChange) {
                                cb(null, require('./routes/accountMessageDetails/detail'))
                            }
                        }, 'accountMessageDetails')
                    }
                },
                {
                    path: 'employeeList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/app'))
                            registerModel(app, require('./models/employeeList'))
                            if (!pathChange) {
                                cb(null, require('./routes/employeeList'))
                            }
                        }, 'employeeList')
                    }
                },
                {
                    path: 'employeeList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/shareBenefitRule'))
                            registerModel(app, require('./models/deviceLaunchArea'))
                            registerModel(app, require('./models/sysRole'))
                            registerModel(app, require('./models/employeeList'))
                            registerModel(app, require('./models/order'))
                            if (!pathChange) {
                                cb(null, require('./routes/employeeList/detail'))
                            }
                        }, 'employeeList')
                    }
                },
                {
                    path: 'orderList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/order'))
                            if (!pathChange) {
                                cb(null, require('./routes/order'))
                            }
                        }, 'order')
                    }
                },
                {
                    path: 'rechargeList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/recharge'))
                            if (!pathChange) {
                                cb(null, require('./routes/recharge'))
                            }
                        }, 'recharge')
                    }
                },
                {
                    path: 'messageList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/message'))
                            if (!pathChange) {
                                cb(null, require('./routes/message'))
                            }
                        }, 'message')
                    }
                },
                {
                    path: 'messageList/add',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/message'))
                            if (!pathChange) {
                                cb(null, require('./routes/message/add'))
                            }
                        }, 'message')
                    }
                },
                {
                    path: 'deviceList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/device'))
                            registerModel(app, require('./models/serviceMode'))
                            registerModel(app, require('./models/deviceLaunchArea'))
                            if (!pathChange) {
                                cb(null, require('./routes/device'))
                            }
                        }, 'device')
                    }
                },
                {
                    path: 'datapointList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/datapoint'))
                            if (!pathChange) {
                                cb(null, require('./routes/datapoint'))
                            }
                        }, 'datapoint')
                    }
                },
                {
                    path: 'alarmList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/alarm'))
                            if (!pathChange) {
                                cb(null, require('./routes/alarm'))
                            }
                        }, 'alarm')
                    }
                },
                {
                    path: 'alarmList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/alarm'))
                            if (!pathChange) {
                                cb(null, require('./routes/alarm/detail'))// 上面已经包含
                            }
                        }, 'alarm')
                    }
                },
                {
                    path: 'installedRule',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/installedRule'))
                            if (!pathChange) {
                                cb(null, require('./routes/installedRule'))
                            }
                        }, 'installedRule')
                    }
                },
                {
                    path: 'installedRule/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/installedRule'))
                            if (!pathChange) {
                                cb(null, require('./routes/installedRule/detail'))
                            }
                        }, 'installedRule')
                    }
                },
                {
                    path: 'installOrder',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/installOrder'))
                            if (!pathChange) {
                                cb(null, require('./routes/installOrder'))
                            }
                        }, 'installOrder')
                    }
                },
                {
                    path: 'installOrder/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/installOrder'))
                            if (!pathChange) {
                                cb(null, require('./routes/installOrder/detail'))
                            }
                        }, 'installOrder')
                    }
                },
                {
                    path: 'deviceMap',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/app'))
                            if (!pathChange) {
                                cb(null, require('./routes/device/map'))
                            }
                        }, 'device')
                    }
                },
                {
                    path: 'deviceList/import',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            if (!pathChange) {
                                cb(null, require('./routes/device/import'))
                            }
                        }, 'device')
                    }
                },
                {
                    path: 'deviceList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/device'))
                            registerModel(app, require('./models/order'))
                            registerModel(app, require('./models/serviceMode'))
                            registerModel(app, require('./models/deviceLaunchArea'))
                            if (!pathChange) {
                                cb(null, require('./routes/device/detail'))// 上面已经包含
                            }
                        }, 'device')
                    }
                },
                {
                    path: 'sysUser',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/sysRole'))
                            if (!pathChange) {
                                cb(null, require('./routes/sysUser'))
                            }
                        }, 'sysUser')
                    }
                },
                {
                    path: 'sysRole',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/sysRole'))
                            if (!pathChange) {
                                cb(null, require('./routes/sysRole'))
                            }
                        }, 'sysRole')
                    }
                },
                {
                    path: 'sysPermission',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/sysPermission'))
                            if (!pathChange) {
                                cb(null, require('./routes/sysPermission'))
                            }
                        }, 'sysPermission')
                    }
                },
                {
                    path: 'sysConfig',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/sysConfig'))
                            if (!pathChange) {
                                cb(null, require('./routes/sysConfig'))
                            }
                        }, 'sysConfig')
                    }
                },
                {
                    path: 'productType',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/productType'))
                            if (!pathChange) {
                                cb(null, require('./routes/productType'))
                            }
                        }, 'productType')
                    }
                },
                {
                    path: 'productType/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            if (!pathChange) {
                                cb(null, require('./routes/productType/detail'))// 上面已经包含
                            }
                        }, 'productType')
                    }
                },
                {
                    path: 'productList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            if (!pathChange) {
                                cb(null, require('./routes/productList'))
                            }
                        }, 'productList')
                    }
                },
                {
                    path: 'productList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/device'))
                            if (!pathChange) {
                                cb(null, require('./routes/productList/detail'))
                            }
                        }, 'productList')
                    }
                },
                {
                    path: 'serviceMode',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/serviceMode'))
                            if (!pathChange) {
                                cb(null, require('./routes/serviceMode'))
                            }
                        }, 'serviceMode')
                    }
                },
                {
                    path: 'feeStandard',
                    getComponent(nextState, cb) {
                        require.ensure([], require => {
                            registerModel(app, require('./models/feeStandard'))
                            cb(null, require('./routes/feeStandard'))
                        }, 'feeStandard')
                    }
                },
                {
                    path: 'deviceLaunchArea',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/deviceLaunchArea'))
                            registerModel(app, require('./models/order'))
                            if (!pathChange) {
                                cb(null, require('./routes/deviceLaunchArea'))
                            }
                        }, 'deviceLaunchArea')
                    }
                },
                {
                    path: 'deviceLaunchArea/:id/:self',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/deviceLaunchArea'))
                            registerModel(app, require('./models/device'))
                            registerModel(app, require('./models/order'))
                            if (!pathChange) {
                                cb(null, require('./routes/deviceLaunchArea/detail'))
                            }
                        }, 'deviceLaunchArea')
                    }
                },
                {
                    path: 'orderAnalysis',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            if (!pathChange) {
                                cb(null, require('./routes/orderAnalysis'))
                            }
                        }, 'dashboard')
                    }
                },
                {
                    path: 'userAnalysis',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            if (!pathChange) {
                                cb(null, require('./routes/userAnalysis'))
                            }
                        }, 'dashboard')
                    }
                },
                {
                    path: 'deviceAnalysis',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            if (!pathChange) {
                                cb(null, require('./routes/deviceAnalysis'))
                            }
                        }, 'dashboard')
                    }
                },
                {
                    path: 'batteryStatistics',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            // registerModel(app, require('./models/batteryStatistics'));
                            if (!pathChange) {
                                cb(null, require('./routes/batteryStatistics'))
                            }
                        }, 'batteryStatistics')
                    }
                },
                {
                    path: 'operatorList',
                    getComponent(nextState, cb) {
                        require.ensure([], require => {
                            registerModel(app, require('./models/sysRole'))
                            registerModel(app, require('./models/operator'))
                            registerModel(app, require('./models/order'))
                            cb(null, require('./routes/operator'))
                        }, 'operator')
                    }
                },
                {
                    path: 'wxList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/sysRole'))
                            registerModel(app, require('./models/wxList'))
                            if (!pathChange) {
                                cb(null, require('./routes/wxList'))
                            }
                        }, 'wxList')
                    }
                },
                {
                    path: 'wxList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/wxList'))
                            registerModel(app, require('./models/order'))
                            registerModel(app, require('./models/recharge'))
                            if (!pathChange) {
                                cb(null, require('./routes/wxList/detail'))
                            }
                        }, 'wxList')
                    }
                },
                {
                    path: 'wxBlackList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/wxList'))
                            registerModel(app, require('./models/recharge'))
                            if (!pathChange) {
                                cb(null, require('./routes/wxBlackList'))
                            }
                        }, 'wxBlackList')
                    }
                },
                {
                    path: 'wxBlackList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/wxList'))
                            registerModel(app, require('./models/order'))
                            if (!pathChange) {
                                cb(null, require('./routes/wxBlackList/detail'))
                            }
                        }, 'wxBlackList')
                    }
                },
                {
                    path: 'operatorList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/sysRole'))
                            registerModel(app, require('./models/shareBenefitRule'))
                            registerModel(app, require('./models/operator'))
                            registerModel(app, require('./models/order'))
                            if (!pathChange) {
                                cb(null, require('./routes/operator'))
                            }
                        }, 'operator')
                    }
                },
                {
                    path: 'operatorList/add',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/sysRole'))
                            registerModel(app, require('./models/shareBenefitRule'))
                            registerModel(app, require('./models/operator'))
                            registerModel(app, require('./models/order'))
                            if (!pathChange) {
                                cb(null, require('./routes/operator/add'))
                            }
                        }, 'operator')
                    }
                },
                {
                    path: 'operatorList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/deviceLaunchArea'))
                            registerModel(app, require('./models/shareBenefitRule'))
                            registerModel(app, require('./models/sysRole'))
                            registerModel(app, require('./models/operator'))
                            registerModel(app, require('./models/order'))
                            if (!pathChange) {
                                cb(null, require('./routes/operator/detail'))
                            }
                        }, 'operator')
                    }
                },
                {
                    path: 'shareBenefitRule',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/shareBenefitRule'))
                            if (!pathChange) {
                                cb(null, require('./routes/shareBenefitRule'))
                            }
                        }, 'shareBenefitRule')
                    }
                },
                {
                    path: 'shareBenefitRule/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/shareBenefitRule'))
                            if (!pathChange) {
                                cb(null, require('./routes/shareBenefitRule/detail'))
                            }
                        }, 'shareBenefitRule')
                    }
                },
                {
                    path: 'feedback',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/feedback'))
                            if (!pathChange) {
                                cb(null, require('./routes/feedback'))
                            }
                        }, 'feedback')
                    }
                },
                {
                    path: 'feedback/:id/:mobile',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            if (!pathChange) {
                                cb(null, require('./routes/feedback/detail'))
                            }
                        }, 'feedback')
                    }
                },
                {
                    path: 'billList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/billList'))
                            if (!pathChange) {
                                cb(null, require('./routes/billList'))
                            }
                        }, 'billList')
                    }
                },
                {
                    path: 'billList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/billList'))
                            registerModel(app, require('./models/order'))
                            if (!pathChange) {
                                cb(null, require('./routes/billList/detail'))
                            }
                        }, 'billList')
                    }
                },
                {
                    path: 'device-group-controller',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/deviceGroup'))
                            registerModel(app, require('./models/device'))
                            if (!pathChange) {
                                cb(null, require('./routes/deviceGroup'))
                            }
                        }, 'deviceGroup')
                    }
                },
                {
                    path: 'device-group-controller/add/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/deviceGroup'))
                            registerModel(app, require('./models/device'))
                            if (!pathChange) {
                                cb(null, require('./routes/deviceGroup/add'))
                            }
                        }, 'deviceGroup')
                    }
                },
                {
                    path: 'agentList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/sysRole'))
                            registerModel(app, require('./models/agent'))
                            if (!pathChange) {
                                cb(null, require('./routes/agent'))
                            }
                        }, 'agent')
                    }
                },
                {
                    path: 'agentList/add',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/sysRole'))
                            registerModel(app, require('./models/agent'))
                            registerModel(app, require('./models/shareBenefitRule'))
                            if (!pathChange) {
                                cb(null, require('./routes/agent/add'))
                            }
                        }, 'agent')
                    }
                },
                {
                    path: 'agentList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/shareBenefitRule'))
                            registerModel(app, require('./models/deviceLaunchArea'))
                            registerModel(app, require('./models/sysRole'))
                            registerModel(app, require('./models/agent'))
                            if (!pathChange) {
                                cb(null, require('./routes/agent/detail'))
                            }
                        }, 'agent')
                    }
                },
                {
                    path: 'cardList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/card/cardList'))
                            if (!pathChange) {
                                cb(null, require('./routes/card'))
                            }
                        }, 'card')
                    }
                },
                {
                    path: 'cardList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/card/cardDetail'))
                            if (!pathChange) {
                                cb(null, require('./routes/card/detail'))
                            }
                        }, 'card')
                    }
                },
                {
                    path: 'depositList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/deposit'))
                            if (!pathChange) {
                                cb(null, require('./routes/deposit'))
                            }
                        }, 'deposit')
                    }
                },
                {
                    path: 'depositList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            if (!pathChange) {
                                cb(null, require('./routes/deposit/detail'))
                            }
                        }, 'deposit')
                    }
                },
                {
                    path: 'rechargeSettings',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/rechargeSettings'))
                            if (!pathChange) {
                                cb(null, require('./routes/rechargeSettings'))
                            }
                        }, 'rechargeSettings')
                    }
                },
                {
                    path: 'workOrder',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/workOrder'))
                            if (!pathChange) {
                                cb(null, require('./routes/workOrder'))
                            }
                        }, 'workOrder')
                    }
                },
                {
                    path: 'workOrder/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/workOrder'))
                            if (!pathChange) {
                                cb(null, require('./routes/workOrder/detail'))
                            }
                        }, 'workOrder')
                    }
                },
                {
                    path: 'appUserList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            // registerModel(app, require('./models/rechargeSettings'));
                            if (!pathChange) {
                                cb(null, require('./routes/appUserList'))
                            }
                        }, 'appUserList')
                    }
                },
                {
                    path: 'appUserList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            // registerModel(app, require('./models/rechargeSettings'));
                            if (!pathChange) {
                                cb(null, require('./routes/appUserList/detail'))
                            }
                        }, 'appUserList')
                    }
                },
                {
                    path: 'maintainerList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/maintainerList'))
                            if (!pathChange) {
                                cb(null, require('./routes/maintainerList'))
                            }
                        }, 'maintainerList')
                    }
                },
                {
                    path: 'maintainerList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/maintainerList'))
                            if (!pathChange) {
                                cb(null, require('./routes/maintainerList/detail'))
                            }
                        }, 'maintainerList')
                    }
                },
                {
                    path: 'faultList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/fault'))
                            if (!pathChange) {
                                cb(null, require('./routes/faultList'))
                            }
                        }, 'faultList')
                    }
                },
                {
                    path: 'faultList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/fault'))
                            if (!pathChange) {
                                cb(null, require('./routes/faultList/detail'))
                            }
                        }, 'faultList')
                    }
                },
                {
                    path: 'appVersion',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/appVersion'))
                            if (!pathChange) {
                                cb(null, require('./routes/newsManager/appVersion'))
                            }
                        }, 'appVersion')
                    }
                },
                {
                    path: 'appVersion/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/appVersion'))
                            if (!pathChange) {
                                cb(null, require('./routes/newsManager/appVersion/detail'))
                            }
                        }, 'appVersion')
                    }
                },
                {
                    path: 'appAd',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/appAd'))
                            if (!pathChange) {
                                cb(null, require('./routes/newsManager/appAd'))
                            }
                        }, 'appAd')
                    }
                },
                {
                    path: 'appAd/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/appAd'))
                            if (!pathChange) {
                                cb(null, require('./routes/newsManager/appAd/detail'))
                            }
                        }, 'appAd')
                    }
                },
                {
                    path: 'alarmAnalysis',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            if (!pathChange) {
                                cb(null, require('./routes/alarmAnalysis'))
                            }
                        }, 'dashboard')
                    }
                },
                {
                    path: 'refund',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/refund'))
                            if (!pathChange) {
                                cb(null, require('./routes/refund'))
                            }
                        }, 'refund')
                    }
                },
                {
                    path: 'refund/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/refund'))
                            if (!pathChange) {
                                cb(null, require('./routes/refund/detail'))
                            }
                        }, 'refund')
                    }
                },
                {
                    path: 'refund/:id/:status',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/refund'))
                            if (!pathChange) {
                                cb(null, require('./routes/refund/audit'))
                            }
                        }, 'refund')
                    }
                },
                {
                    path: 'shareBenefitInfo',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/app'))
                            registerModel(app, require('./models/shareBenefitInfo'))
                            if (!pathChange) {
                                cb(null, require('./routes/shareBenefitInfo'))
                            }
                        }, 'shareBenefitInfo')
                    }
                },
                {
                    path: 'shareBenefitInfo/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/app'))
                            registerModel(app, require('./models/shareBenefitInfo'))
                            if (!pathChange) {
                                cb(null, require('./routes/shareBenefitInfo/detail'))
                            }
                        }, 'shareBenefitInfo')
                    }
                },
                {
                    path: 'ShareBenefitSetting',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            if (!pathChange) {
                                cb(null, require('./routes/shareBenefitSetting'))
                            }
                        }, 'shareBenefitSetting')
                    }
                },
                {
                    path: 'abnormalOrder',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/abnormalOrder'))
                            if (!pathChange) {
                                cb(null, require('./routes/abnormalOrder'))
                            }
                        }, 'refund')
                    }
                },
                {
                    path: 'abnormalOrder/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/abnormalOrder'))
                            if (!pathChange) {
                                cb(null, require('./routes/abnormalOrder/detail'))
                            }
                        }, 'refund')
                    }
                },
                {
                    path: 'setting',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/app'))
                            if (!pathChange) {
                                cb(null, require('./routes/setting'))
                            }
                        }, 'setting')
                    }
                },
                {
                    path: 'messageAlarm',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/messageAlarm'))
                            if (!pathChange) {
                                cb(null, require('./routes/messageAlarm'))
                            }
                        }, 'messageAlarm')
                    }
                },
                {
                    path: 'cardCoupons',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/cardCoupons'))
                            if (!pathChange) {
                                cb(null, require('./routes/cardCoupons'))
                            }
                        }, 'cardCoupons')
                    }
                },
                {
                    path: 'cardCoupons/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/cardCoupons'))
                            if (!pathChange) {
                                cb(null, require('./routes/cardCoupons/detail'))
                            }
                        }, 'cardCoupons')
                    }
                },
                {
                    path: 'advertisement',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            if (!pathChange) {
                                cb(null, require('./routes/advertisementSetting'))
                            }
                        }, 'advertisement')
                    }
                },
                // boliwei项目特有
                {
                    path: 'batteryList',
                    getComponent(nextState, cb) {
                        require.ensure([], require => {
                            registerModel(app, require('./models/batteryList'))
                            cb(null, require('./routes/batteryList'))
                        }, 'batteryList')
                    }
                },
                {
                    path: 'batteryList/:id',
                    getComponent(nextState, cb) {
                        require.ensure([], require => {
                            registerModel(app, require('./models/batteryList'))
                            registerModel(app, require('./models/order'))
                            cb(null, require('./routes/batteryList/detail'))
                        }, 'batteryList')
                    }
                },
                {
                    path: 'banBatteryList',
                    getComponent(nextState, cb) {
                        require.ensure([], require => {
                            registerModel(app, require('./models/banBatteryList'))
                            cb(null, require('./routes/banBatteryList'))
                        }, 'banBatteryList')
                    }
                },
                {
                    path: 'batteryStation',
                    getComponent(nextState, cb) {
                        require.ensure([], require => {
                            registerModel(app, require('./models/batteryStation'))
                            cb(null, require('./routes/batteryStation'))
                        }, 'batteryStation')
                    }
                },
                {
                    path: 'batteryStation/:id',
                    getComponent(nextState, cb) {
                        require.ensure([], require => {
                            registerModel(app, require('./models/app'))
                            registerModel(app, require('./models/batteryStation'))
                            cb(null, require('./routes/batteryStation/detail'))
                        }, 'batteryStation')
                    }
                },
                {
                    path: 'unitCabinOrderLog',
                    getComponent(nextState, cb) {
                        require.ensure([], require => {
                            registerModel(app, require('./models/unitCabinOrderLog'))
                            cb(null, require('./routes/unitCabinOrderLog'))
                        }, 'unitCabinOrderLog')
                    }
                },
                {
                    path: 'recordDay/day/:id/:mac',
                    getComponent(nextState, cb) {
                        require.ensure([], require => {
                            registerModel(app, require('./models/recordDay'))
                            cb(null, require('./routes/recordDay'))
                        }, 'batteryStation')
                    }
                },
                {
                    path: 'rentList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/rentList'))
                            if (!pathChange) {
                                cb(null, require('./routes/rentList'))
                            }
                        }, 'rentList')
                    }
                },
                {
                    path: 'cabinetDoorFaultList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/cabinetDoorFaultList'))
                            if (!pathChange) {
                                cb(null, require('./routes/cabinetDoorFaultList'))
                            }
                        }, 'cabinetDoorFaultList')
                    }
                },
                {
                    path: 'Doorfailure',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/Doorfailure'))
                            if (!pathChange) {
                                cb(null, require('./routes/Doorfailure'))
                            }
                        }, 'Doorfailure')
                    }
                },
                {
                    path: 'batteryLose',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/batteryLose'))
                            if (!pathChange) {
                                cb(null, require('./routes/batteryLose'))
                            }
                        }, 'batteryLose')
                    }
                },
                {
                    path: '/batteryLoseApplayList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/batteryLose'))
                            if (!pathChange) {
                                cb(null, require('./routes/batteryLose/applyList'))
                            }
                        }, 'batteryLose')
                    }
                },
                {
                    path: 'recordDay',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/recordDay'))
                            if (!pathChange) {
                                cb(null, require('./routes/recordDay'))
                            }
                        }, 'recordDay')
                    }
                },
                {
                    path: 'faultRecord',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/faultRecord'))
                            if (!pathChange) {
                                cb(null, require('./routes/faultRecord'))
                            }
                        }, 'faultRecord')
                    }
                },

                {
                    path: 'orderStatistics',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            // registerModel(app, require('./models/orderStatistics'));
                            if (!pathChange) {
                                cb(null, require('./routes/orderStatistics'))
                            }
                        }, 'orderStatistics')
                    }
                },
                {
                    path: 'cabinetStatistics',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            // registerModel(app, require('./models/cabinetStatistics'));
                            if (!pathChange) {
                                cb(null, require('./routes/cabinetStatistics'))
                            }
                        }, 'cabinetStatistics')
                    }
                },
                {
                    path: 'userStatistics',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            // registerModel(app, require('./models/userStatistics'));
                            if (!pathChange) {
                                cb(null, require('./routes/userStatistics'))
                            }
                        }, 'userStatistics')
                    }
                },
                {
                    path: 'pinList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/pinList'))
                            if (!pathChange) {
                                cb(null, require('./routes/pinList'))
                            }
                        }, 'pinList')
                    }
                },
                {
                    path: 'vehicleList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/vehicleList'))
                            if (!pathChange) {
                                cb(null, require('./routes/vehicleList'))
                            }
                        }, 'vehicleList')
                    }
                },
                {
                    path: 'vehicleList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/vehicleList'))
                            cb(null, require('./routes/vehicleList/detail'))
                        }, 'vehicleList')
                    }
                },
                {
                    path: 'recordList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/recordList'))
                            if (!pathChange) {
                                cb(null, require('./routes/recordList'))
                            }
                        }, 'recordList')
                    }
                },
                {
                    path: 'recordList/:mouth',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/recordMouth'))
                            if (!pathChange) {
                                cb(null, require('./routes/recordMouth'))
                            }
                        }, 'recordMouth')
                    }
                },
                {
                    path: 'recordList/:mouth/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/recordMouth'))
                            if (!pathChange) {
                                cb(null, require('./routes/recordMouth/detail'))
                            }
                        }, 'recordMouth')
                    }
                },
                {
                    path: 'monthlyFreezing',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/monthlyFreezing'))
                            if (!pathChange) {
                                cb(null, require('./routes/monthlyFreezing'))
                            }
                        }, 'monthlyFreezing')
                    }
                },
                {
                    path: 'monthlyFreezing/:id',
                    getComponent(nextState, cb) {
                        require.ensure([], require => {
                            registerModel(app, require('./models/monthlyFreezing'))
                            cb(null, require('./routes/monthlyFreezing/detail'))
                        }, 'monthlyFreezing')
                    }
                },
                {
                    path: 'enterpriseOperationRecord',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/enterpriseOperationRecord'))
                            if (!pathChange) {
                                cb(null, require('./routes/enterpriseOperationRecord'))
                            }
                        }, 'enterpriseOperationRecord')
                    }
                },
                {
                    path: 'enterpriseOperationRecordFinance', // 财务专用
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/enterpriseOperationRecord'))
                            if (!pathChange) {
                                cb(null, require('./routes/enterpriseOperationRecord'))
                            }
                        }, 'enterpriseOperationRecord')
                    }
                },
                {
                    path: 'financialRecords',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/financialRecords'))
                            if (!pathChange) {
                                cb(null, require('./routes/financialRecords'))
                            }
                        }, 'financialRecords')
                    }
                },
                {
                    path: 'abnormalBattery',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/abnormalBattery'))
                            if (!pathChange) {
                                cb(null, require('./routes/abnormalBattery'))
                            }
                        }, 'abnormalBattery')
                    }
                },
                {
                    path: 'miniAppAannouncement',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/miniAppAannouncement'))
                            if (!pathChange) {
                                cb(null, require('./routes/miniAppAannouncement'))
                            }
                        }, 'miniAppAannouncement')
                    }
                },
                {
                    path: 'miniAppAannouncement/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/miniAppAannouncement'))
                            if (!pathChange) {
                                cb(null, require('./routes/miniAppAannouncement/detail'))
                            }
                        }, 'miniAppAannouncement')
                    }
                },
                {
                    path: 'couponList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/couponList'))
                            if (!pathChange) {
                                cb(null, require('./routes/couponList'))
                            }
                        }, 'couponList')
                    }
                },
                {
                    path: 'couponList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/couponList'))
                            if (!pathChange) {
                                cb(null, require('./routes/couponList/detail'))
                            }
                        }, 'couponList')
                    }
                },
                {
                    path: 'stationMasterList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/stationMasterList'))
                            if (!pathChange) {
                                cb(null, require('./routes/stationMasterList'))
                            }
                        }, 'stationMasterList')
                    }
                },
                {
                    path: 'stationMasterList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/stationMasterList'))
                            if (!pathChange) {
                                cb(null, require('./routes/stationMasterList/detail'))
                            }
                        }, 'stationMasterList')
                    }
                },
                {
                    path: 'stationMasterApply',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/stationMasterApply'))
                            if (!pathChange) {
                                cb(null, require('./routes/stationMasterApply'))
                            }
                        }, 'stationMasterApply')
                    }
                },
                {
                    path: 'stationActivity',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/stationActivity'))
                            if (!pathChange) {
                                cb(null, require('./routes/stationActivity'))
                            }
                        }, 'stationActivity')
                    }
                },
                {
                    path: 'stationActivity/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/stationActivity'))
                            if (!pathChange) {
                                cb(null, require('./routes/stationActivity/detail'))
                            }
                        }, 'stationActivity')
                    }
                },
                {
                    path: 'earlyWarningSetUp',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/earlyWarningSetUp'))
                            if (!pathChange) {
                                cb(null, require('./routes/earlyWarningSetUp'))
                            }
                        }, 'earlyWarningSetUp')
                    }
                },
                {
                    path: 'earlyWarningRecord',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/earlyWarningRecord'))
                            if (!pathChange) {
                                cb(null, require('./routes/earlyWarningRecord'))
                            }
                        }, 'earlyWarningRecord')
                    }
                },
                {
                    path: 'stationCashOut',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/stationCashOut'))
                            if (!pathChange) {
                                cb(null, require('./routes/stationCashOut'))
                            }
                        }, 'stationCashOut')
                    }
                },
                {
                    path: 'earlyWarningSetUp',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/earlyWarningSetUp'))
                            if (!pathChange) {
                                cb(null, require('./routes/earlyWarningSetUp'))
                            }
                        }, 'earlyWarningSetUp')
                    }
                },
                {
                    path: 'earlyWarningRecord',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/earlyWarningRecord'))
                            if (!pathChange) {
                                cb(null, require('./routes/earlyWarningRecord'))
                            }
                        }, 'earlyWarningRecord')
                    }
                },
                {
                    path: 'approvalList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/approvalList'))
                            if (!pathChange) {
                                cb(null, require('./routes/approvalList'))
                            }
                        }, 'approvalList')
                    }
                },
                {
                    path: 'approvalList/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/approvalList'))
                            if (!pathChange) {
                                cb(null, require('./routes/approvalList/detail'))
                            }
                        }, 'approvalList')
                    }
                },
                {
                    path: 'depositRdefund',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/depositRdefund'))
                            if (!pathChange) {
                                cb(null, require('./routes/depositRdefund'))
                            }
                        }, 'depositRdefund')
                    }
                },
                {
                    path: 'depositRdefund/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/depositRdefund'))
                            if (!pathChange) {
                                cb(null, require('./routes/depositRdefund/detail'))
                            }
                        }, 'depositRdefund')
                    }
                },
                {
                    path: 'userIncomeDetail',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/userIncomeDetail'))
                            if (!pathChange) {
                                cb(null, require('./routes/userIncomeDetail'))
                            }
                        }, 'userIncomeDetail')
                    }
                },
                {
                    path: 'monthlyCardRefundRecord',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/monthlyCardRefundRecord'))
                            registerModel(app, require('./models/monthlyFreezing'))
                            if (!pathChange) {
                                cb(null, require('./routes/monthlyCardRefundRecord'))
                            }
                        }, 'monthlyCardRefundRecord')
                    }
                },
                {
                    path: 'monthlyAccount',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/monthlyAccount'))
                            if (!pathChange) {
                                cb(null, require('./routes/monthlyAccount'))
                            }
                        }, 'monthlyAccount')
                    }
                },
                {
                    path: 'monthlyAccount/:id',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/monthlyAccount'))
                            if (!pathChange) {
                                cb(null, require('./routes/monthlyAccount/detail'))
                            }
                        }, 'monthlyAccount')
                    }
                },
                {
                    path: 'DMSbatteryList',//DMS电池管理列表
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/DMSbatteryList'))
                            if (!pathChange) {
                                cb(null, require('./routes/DMSbatteryList'))
                            }
                        }, 'DMSbatteryList')
                    }
                },
                {
                    path: 'protocol',//协议管理
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/protocol'))
                            if (!pathChange) {
                                cb(null, require('./routes/protocol'))
                            }
                        }, 'protocol')
                    }
                },
                {
                    path: 'firmwareUpdate',//OTA固件升级
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/firmwareUpdate'))
                            if (!pathChange) {
                                cb(null, require('./routes/firmwareUpdate'))
                            }
                        }, 'firmwareUpdate')
                    }
                },
                {
                    path: 'firmwareUpdate/detail/:record',//OTA固件升级详情
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/firmwareUpdate'))
                            if (!pathChange) {
                                cb(null, require('./routes/firmwareUpdate/detail'))
                            }
                        }, 'firmwareUpdate')
                    }
                },
                {
                    path: 'firmwareUpdate/ruleRecord/:sno',//OTA固件规则升级记录
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/firmwareUpdate'))
                            if (!pathChange) {
                                cb(null, require('./routes/firmwareUpdate/ruleRecord'))
                            }
                        }, 'firmwareUpdate')
                    }
                },
                {
                    path: 'otaDeviceList',//OTA固件设备列表
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/otaDeviceList'))
                            if (!pathChange) {
                                cb(null, require('./routes/otaDeviceList'))
                            }
                        }, 'otaDeviceList')
                    }
                },
                {
                    path: 'otaDeviceList/:id',//OTA固件设备列表
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/otaDeviceList'))
                            if (!pathChange) {
                                cb(null, require('./routes/otaDeviceList/detail'))
                            }
                        }, 'otaDeviceList')
                    }
                },
                {
                    path: 'unitWarehouseSingular',//单元仓异常
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/unitWarehouseSingular'))
                            if (!pathChange) {
                                cb(null, require('./routes/unitWarehouseSingular'))
                            }
                        }, 'unitWarehouseSingular')
                    }
                },
                {
                    path: 'filesimg'
                },
                {
                    path: 'integralStrategy',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/integralStrategy'))
                            if (!pathChange) {
                                cb(null, require('./routes/integralStrategy'))
                            }
                        }, 'integralStrategy')
                    }
                },
                {
                    path: 'integralRecords',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/integralRecords'))
                            if (!pathChange) {
                                cb(null, require('./routes/integralRecords'))
                            }
                        }, 'integralRecords')
                    }
                },
                {
                    path: 'integralLevel',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/integralLevel'))
                            if (!pathChange) {
                                cb(null, require('./routes/integralLevel'))
                            }
                        }, 'integralLevel')
                    }
                },
                {
                    path: 'agentBusinessIncome',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/agentBusinessIncome'))
                            if (!pathChange) {
                                cb(null, require('./routes/agentBusinessIncome'))
                            }
                        }, 'agentBusinessIncome')
                    }
                },
                {
                    path: 'agentBusinessIncome/:month',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/agentBusinessIncome'))
                            if (!pathChange) {
                                cb(null, require('./routes/agentBusinessIncome/monthIndex'))
                            }
                        }, 'agentBusinessIncome')
                    }
                },
                {
                    path: 'agentBusinessIncome/:month/:day',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/agentBusinessIncome'))
                            if (!pathChange) {
                                cb(null, require('./routes/agentBusinessIncome/dayIndex'))
                            }
                        }, 'agentBusinessIncome')
                    }
                },
                {
                    path: 'doubleElevenLuckDrawRecordList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/doubleElevenLuckDrawRecordList'))
                            if (!pathChange) {
                                cb(null, require('./routes/doubleElevenLuckDrawRecordList'))
                            }
                        }, 'doubleElevenLuckDrawRecordList')
                    }
                },
                {
                    path: 'doubleElevenPayRecordList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/doubleElevenPayRecordList'))
                            if (!pathChange) {
                                cb(null, require('./routes/doubleElevenPayRecordList'))
                            }
                        }, 'doubleElevenPayRecordList')
                    }
                },
                {
                    path: 'doubleTwelvePayRecordList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/doubleTwelvePayRecordList'))
                            if (!pathChange) {
                                cb(null, require('./routes/doubleTwelvePayRecordList'))
                            }
                        }, 'doubleTwelvePayRecordList')
                    }
                },
                {
                    path: 'operationAssets',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/operationAssets'))
                            if (!pathChange) {
                                cb(null, require('./routes/operationAssets'))
                            }
                        }, 'operationAssets')
                    }
                },
                {
                    path: 'operationAssetsOptRecords',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/faultRecord'))
                            if (!pathChange) {
                                cb(null, require('./routes/operationAssetsOptRecords'))
                            }
                        }, 'operationAssetsOptRecords')
                    }
                },
                {
                    path: 'refundApplication',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/refundApplication'))
                            registerModel(app, require('./models/monthlyFreezing'))
                            if (!pathChange) {
                                cb(null, require('./routes/refundApplication'))
                            }
                        }, 'refundApplication')
                    }
                },
                {
                    path: 'stationAmountDetails',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/stationAmountDetails'))
                            if (!pathChange) {
                                cb(null, require('./routes/stationAmountDetails'))
                            }
                        }, 'stationAmountDetails')
                    }
                },
                {
                    path: 'workOrderType',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/workOrderType'))
                            if (!pathChange) {
                                cb(null, require('./routes/workOrderType'))
                            }
                        }, 'workOrderType')
                    }
                },
                {
                    path: 'workOrderList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/workOrderList'))
                            registerModel(app, require('./models/sysUser'))
                            if (!pathChange) {
                                cb(null, require('./routes/workOrderList'))
                            }
                        }, 'workOrderList')
                    }
                },
                {
                    path: 'workOrderFaultType',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/workOrderFaultType'))
                            registerModel(app, require('./models/sysUser'))
                            if (!pathChange) {
                                cb(null, require('./routes/workOrderFaultType'))
                            }
                        }, 'workOrderFaultType')
                    }
                },
                {
                    path: 'workOrderClassManage',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/workOrderClassManage'))
                            registerModel(app, require('./models/sysUser'))
                            if (!pathChange) {
                                cb(null, require('./routes/workOrderClassManage'))
                            }
                        }, 'workOrderClassManage')
                    }
                },
                {
                    path: 'distributionRecord',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/distributionRecord'))
                            if (!pathChange) {
                                cb(null, require('./routes/distributionRecord'))
                            }
                        }, 'distributionRecord')
                    }
                },
                {
                    path: 'FAQList',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/FAQList'))
                            if (!pathChange) {
                                cb(null, require('./routes/FAQList'))
                            }
                        }, 'FAQList')
                    }
                },
                {
                    path: 'questionType',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            registerModel(app, require('./models/questionType'))
                            if (!pathChange) {
                                cb(null, require('./routes/questionType'))
                            }
                        }, 'questionType')
                    }
                },
                {/***/ }, // 作为脚本替换路由识别的字符，不可删
                {
                    path: '*',
                    getComponent(nextState, cb) {
                        pathChange = false
                        require.ensure([], require => {
                            if (!pathChange) {
                                cb(null, require('./routes/error'))
                            }
                        }, 'error')
                    }
                }
            ]
        }
    ]

    return <Router history={history} routes={routes} onUpdate={() => pathChange = true}/>
}

Routers.propTypes = {
    history: PropTypes.object,
    app: PropTypes.object
}

export default Routers
