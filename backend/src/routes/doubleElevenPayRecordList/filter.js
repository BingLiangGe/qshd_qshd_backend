/**
 * Created by C:\Users\admin on 2019/11/04.
 */

import React, { Component } from 'react';
import { Button, Modal, message, Row, Col } from 'antd';
import Pc from "../../components/permissionControl";
import Export from '../../components/export';
import { columns } from './table';
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '电池条码', value: 'barCode' },
    { name: '电池Mac', value: 'mac' },
    { name: '当前位置', value: 'location' },
];

export const workStatus = [
    { name: '设备状态', value: '' },
    { name: '正常', value: 8 },
    { name: '故障', value: 6 },
    { name: '告警', value: 9 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'barCode',
        };
    }

    getQueryData(reload) {
        const { key, keyWord, workStatusKey } = this.state;
        return {
            [key]: keyWord,
            status: workStatusKey,
            random: reload === 1 ? Math.random() : undefined,
        };
    }

    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) {
            this.setState({ modalVisible: true });
        } else {
            message.warn('请选择要删除的选项');
        }
    }

    delete = () => {
        const { keys } = this.props;
        // this.setState({ modalVisible: false });
        // this.props.delete(keys);
    }

    search = (reload, params) => {
        // 重新获取数据
        this.fillterComponentRef && this.fillterComponentRef.search(reload, params)
    }

    render() {
        const { key, workStatusKey, modalVisible } = this.state;
        const { keys, exportTitle, doubleElevenPayRecordList: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                {/* <FillterComponent
                    ref={ref => this.fillterComponentRef = ref}
                    headerContainer={{
                        title: "xxx列表",
                        url: "/wxList",
                        btnName: "返回列表"
                    }}
                    searchInput={{
                        options,
                        key,
                        placeholder: "请输入信息",
                        onSelectChange: (e, that) => { },
                        onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) }) }
                    }}
                    searchDateRange={{
                        dateRange,
                        defaultRange,
                        dateChange: (e, that) => { }
                    }}
                    searchButtons={{
                        searchCallBack: this.props.query,
                        resetCallBack: (state) => { },
                        beginParamName: "begin",
                        endParamName: "end"
                    }}
                    exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                    workStatusList={[
                        {
                            key: "msgStatus",
                            options: workStatus,
                            initKey: "",
                        },
                        {
                            key: "warningType",
                            options: cityMsg,
                            initKey: "",
                        },
                        {
                            key: "provinceSelector",
                            initKey: "",
                        },
                        {
                            key: "streetSelector",
                            initKey: "",
                        },
                        {
                            key: "customSelector",
                            options: timeTypeOptions,
                            initKey: "",
                            getParams: (content) => {
                                return {
                                    rentalTimeMin: Number(content.split("-")[0]) || "",
                                    entalTimeMax: Number(content.split("-")[1]) || "",
                                }
                            }
                        },
                    ]}
                    otherParams={{ type: workStatusKey }}
                >
                    <div>text</div>
                </FillterComponent> */}
                
                <Row type="flex" justify="end" gutter={4}>
                    <Col>
                        <Export
                            columns={columns}
                            title={exportTitle}
                            queryData={() => { }}
                            tableDisplay={tableDisplay}
                            ids={keys}
                        />
                    </Col>
                    <Col>
                        <Pc url="/sysConfPackage/add">
                            <Button
                                type="primary"
                                onClick={() => { }}
                                icon="plus"
                                className="opt-but"
                            >
                                添加
						    </Button>
                        </Pc>
                    </Col>
                    <Col>
                        <Pc url="/sysConfPackage/add">
                            <Button
                                icon="close"
                                type="primary"
                                className="opt-but"
                                onClick={this.openModal}
                            >
                                删除
					        </Button>
                        </Pc>
                    </Col>
                </Row>
                <Modal
                    title="删除选项"
                    visible={modalVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    确定要删除所选的选项吗？
				</Modal>
            </div>
        );
    }
}

export default IndexFilter;
