/**
 * Created by C:\Users\admin on 2019/04/15.
 */

import React, { Component } from 'react'
import { Button, Row, Col } from 'antd'
import { api } from '../../services/couponList'
import Pc from '@/components/permissionControl'
import FillterComponent from "@/components/pages/FillterComponent"
import { keyInputChange } from "@/utils/util"

export const options = [
    { name: '红包ID', value: 'couponId' },
    { name: '红包名称', value: 'name' }
]
//t === 0 ? "进行中" : t === 1 ? "待审核" : t === 2 ? "已结束" : t === 3 ? "已拒绝" : t === 4 ? "待发布" : t === 5 ? "已下架" : t === 6 ? "已取消"
export const workStatus = [
    { name: '状态', value: '' },
    { name: '发布中', value: 0 },
    { name: '待审核', value: 1 },
    { name: '已结束', value: 2 },
    { name: '已拒绝', value: 3 },
    { name: '待发布', value: 4 },
    { name: '已下架', value: 5 },
    { name: '已取消', value: 6 }
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'couponId'
        }
    }

    render() {
        const { key } = this.state
        const { keys, exportTitle, couponList: { tableDisplay } } = this.props
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => {
                            that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "couponId" }) })
                        }
                    }}
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query }}
                    workStatusList={[
                        {
                            key: "status",
                            options: workStatus,
                            initKey: ""
                        }
                    ]}
                />
                <Row gutter={4} type="flex" justify="end">
                    <Col>
                        <Pc url={api.addCoupon}>
                            <Button
                                type="primary"
                                onClick={() => this.props.add()}
                                icon="plus"
                                className="opt-but"
                            >
                                添加红包
                            </Button>
                        </Pc>
                    </Col>
                </Row>
            </div>
        )
    }
}

export default IndexFilter
