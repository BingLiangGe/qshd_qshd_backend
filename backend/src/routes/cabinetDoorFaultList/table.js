/**
 * Created by C:\Users\Micheal.chen on 2018/10/29.
 */

import React, { Component } from 'react';
import { Table, Button, message, Form, Input, Modal } from 'antd';
import { Link } from 'dva/router';
import { defaultData } from '../../services/cabinetDoorFaultList';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableDecorator } from '../../components/tableDecorator';
import moment from 'moment';
import { connect } from "dva";
import ReasonModal from '../../components/reasonModal';
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '站点名称',
        key: 'name',
        dataIndex: 'name',
        render: (text, record) => text || "---"
    },
    {
        title: '仓门编号',
        key: 'serial',
        dataIndex: 'serial',
        render: (text, record) => text || "---"
    },
    {
        title: '电池条码',
        key: 'barsn',
        dataIndex: 'barsn',
        render: (text, record) => (text === "---" || text === "--" || text === "") ? "未读到电池条码电池" : (text || "---")
    },
    {
        title: '设置原因',
        key: 'reason',
        dataIndex: 'reason',
        width: "25%",
        render: (text, record) => text ? <div>
            {text}
        </div> : "---"
    },
    {
        title: '操作人',
        key: 'userName',
        dataIndex: 'userName',
        render: (text, record) => text || "---"
    },
    {
        title: '故障时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: text => text ? moment(text).format('YYYY-MM-DD HH:mm:ss') : '',
    },
    {
        title: '地址',
        key: 'address',
        dataIndex: 'address',
        render: text => text || "---",
    },
    {
        title: '操作',
        key: 'doorEnable',
        dataIndex: 'doorEnable',
    }
];

const sty = {
    wrapper: {
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        padding: 20,
    },
    col: {
        flex: '0 0 33%',
        height: 60,
    },
    title: {
        color: '#108ee9',
    },
    text: {
        marginTop: 5,
    },
    textArea: {
        resize: 'none',
    }
};

@connect(({ cabinetDoorFaultList }) => ({ cabinetDoorFaultList }))
@Form.create()
@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData.query },
            dateText: '处理故障',
            current: 1, size: 20,

        };
        this.queryApi = 'cabinetDoorFaultList/query';
        this.columns = columns.map(c => c.key === 'doorEnable' ? { ...c, render: this.renderOpt } : c);
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };
    onChanges = (record) => {
        const { dispatch } = this.props;
        // dispatch({
        // 	type: 'cabinetDoorFaultList/setCabinet',
        // 	payload: {
        // 		mac: mac,
        // 		ctrlType: 0,
        // 		doors: [
        // 			{
        // 				idx: serial
        // 			}
        // 		]
        // 	}
        // });
        this.setState({
            sno: record.cabinetSno,
            mac: record.mac,
            serial: record.serial,
            ctrlType: record.ctrlType,
        })
        dispatch({
            type: 'cabinetDoorFaultList/updateState',
            payload: {
                refundVisible: true,
                refundItem: record,
            }
        });

    };

    cancel = () => {
        const { dispatch } = this.props;
        dispatch({
            type: 'cabinetDoorFaultList/updateState',
            payload: {
                refundVisible: false,
            }
        });
    }

    modalHandleOk = (stationValue) => {
        const { cabinetDoorFaultList: { refundItem }, dispatch } = this.props
        const barCode = (refundItem.barsn === "---" || refundItem.barsn === "--" || refundItem.barsn === "") ? "未读到电池条码电池" : refundItem.barsn
        if (refundItem.chargeEnable) {
            dispatch({
                type: 'cabinetDoorFaultList/setCabinetDoorAndChargeEnableStatus',
                payload: {
                    barCode,
                    mac: refundItem.mac,
                    sno: refundItem.cabinetSno,
                    chargeCtrlType: 0,
                    doors: [
                        {
                            idx: refundItem.serial
                        }
                    ],
                    reason: stationValue,
                    refundVisible: false,
                }
            });
        } else {
            dispatch({
                type: 'cabinetDoorFaultList/setCabinet',
                payload: {
                    barCode,
                    mac: refundItem.mac,
                    sno: refundItem.cabinetSno,
                    ctrlType: refundItem.ctrlType == 0 ? 1 : 0,
                    doors: [
                        {
                            idx: refundItem.serial
                        }
                    ],
                    reason: stationValue,
                    refundVisible: false,
                }
            });
        }
    }

    renderOpt = (text, record) => (
        <Button type="primary" onClick={val => this.onChanges(record)}>
            {text == 1 ? '设为正常' : ''}
        </Button>

    )

    render() {
        const { select, selectedRowKeys, cabinetDoorFaultList: { list, pagination, refundVisible, reasonList, refundItem }, form: { getFieldDecorator }, notShow = [], loading, dispatch, ...props } = this.props;
        const { current } = this.state;
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null;

        const reasonMsg = reasonList || []
        const modalTitle = `原因`
        const inputErrorMessage = `请输入原因`
        let loadingModal = false
        if (refundItem) {
            const loadingStr = `cabinetDoorFaultList/${!refundItem.chargeEnable ? "setCabinet" : "setCabinetDoorAndChargeEnableStatus"}`
            loadingModal = refundItem ? loading.effects[loadingStr] : false
        }

        const newColumns = this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={list}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
                {
                    refundVisible ?
                        <ReasonModal
                            refundVisible={refundVisible} //是否显示隐藏modal
                            reasonMsg={reasonMsg} //原因列表
                            modalTitle={modalTitle} //弹窗title
                            inputErrorMessage={inputErrorMessage} //输入框错误提示信息
                            loadingModal={loadingModal} //加载loading
                            dispatch={dispatch}
                            modalHandleOk={this.modalHandleOk} //确定回调函数
                            cancel={this.cancel} //取消回调函数
                        />
                        : null
                }
            </div>
        );
    }
}

export default IndexTable;

