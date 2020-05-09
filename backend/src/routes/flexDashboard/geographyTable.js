/**
 * @Description: 列表
 * @author pdl
 * @date 2020/5/8
*/

import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Table } from 'antd'

const columns = [
    {
        title: '地区',
        dataIndex: 'city',
        render: t => t || "---",
        width: "100"
    },
    {
        title: '电池数量',
        dataIndex: 'batteryCount',
        render: t => t || "0",
        width: "100"
    },
    {
        title: '占比',
        dataIndex: 'ratio',
        render: t => t || "---",
        width: "100"
    }
]

class GeographyTable extends Component {
    constructor(props) {
        super(props)

    }

    render() {
        const { data } = this.props
        return (
            <div>
                <Table
                    columns={columns}
                    dataSource={data}
                    scroll={{ y: 400 }}
                    pagination={false}
                />
            </div>
        )
    }
}

GeographyTable.propTypes = {}

export default GeographyTable