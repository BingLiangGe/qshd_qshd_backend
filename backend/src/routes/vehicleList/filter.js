import React, { Component } from 'react';
import { Button, Row, Col } from 'antd';
import ImportPage from './importModal';
import Export from '../../components/export';
import { columnsCar } from './table';
import FillterComponent from "@/components/pages/FillterComponent"


export const optionsCar = [
    { name: '车牌号', value: 'licensePlateNumber' },
    { name: '用户昵称', value: 'nickname' },
    { name: '电话号码', value: 'mobile' },
    { name: '车架号', value: 'frameNumber' },
];
export const optionsUser = [
    { name: '电话号码', value: 'mobile' },
    { name: '用户昵称', value: 'nickname' },
];


class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: this.props.status ? "mobile" : "licensePlateNumber",
            type: 1,//导入 1=车辆, 2=绑定信息
            importVisible: false,
        };
    }

    onCancel = (e) => {
        this.setState({ importVisible: false });
        if (this.indexPageFillterComponent) this.indexPageFillterComponent.search(1);
    }

    render() {
        const { key, importVisible } = this.state;
        const { keys, exportTitle, tableDisplay, vehicleList: { list, tempDetail: { merchantMsg } }, status, dispatch } = this.props;
        const title = status ? (<div>车架号：{status || "---"}</div>) : "车辆列表"
        const options = status ? optionsUser : optionsCar
        const merchantMsgNew = merchantMsg || []
        let workStatus = [{ name: '所属商', value: '' }]
        merchantMsgNew.length && merchantMsgNew.forEach((item, index) => {
            workStatus.push({ name: item.name, value: item.id })
        })
        return (
            <div className="filterPageMain">
                {
                    workStatus.length > 1 ?
                        <FillterComponent
                            ref={ref => this.indexPageFillterComponent = ref}
                            headerContainer={{ title }}
                            searchInput={{
                                options,
                                key,
                            }}
                            searchDateRange={{}}
                            searchButtons={{ searchCallBack: this.props.query, beginParamName: "startTime" }}
                            exportObj={{ columns: columnsCar, exportTitle, tableDisplay, ids: keys }}
                            workStatusList={[
                                {
                                    key: "enterpriseId",
                                    options: workStatus,
                                    initKey: "",
                                },
                            ]}
                        />
                        : null
                }

                {
                    status ?
                        <FillterComponent
                            headerContainer={{ title, showBotton: true }}
                            searchInput={{
                                options,
                                key,
                            }}
                            searchDateRange={{}}
                            searchButtons={{ searchCallBack: this.props.query, beginParamName: "startTime" }}
                        >

                        </FillterComponent>
                        : null
                }

                {status ? null :
                    <Row gutter={4} type="flex" justify="end">
                        <Col>
                            <Button onClick={() => this.props.addMerchant(true)} style={{ padding: "0 1em" }} icon="plus">添加商户</Button>
                        </Col>
                        <Col>
                            <Button icon="upload" className="opt-but" style={{ padding: "0 1em" }} onClick={() => this.setState({ importVisible: true, type: 1 })}>导入车辆</Button>
                        </Col>
                        <Col>
                            <Button icon="upload" className="opt-but" style={{ padding: "0 1em" }} onClick={() => this.setState({ importVisible: true, type: 2 })}>导入绑定信息</Button>
                        </Col>
                    </Row>
                }

                <ImportPage visible={importVisible} pageType={this.state.type} onCancel={this.onCancel} dispatch={dispatch} />

            </div>
        );
    }
}

export default Filter;
