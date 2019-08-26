/**
 * Created by C:\Users\admin on 2018/12/26.
 */

import React, { Component } from 'react';
import { Modal, message } from 'antd';
import RecordListFilter from "../recordList/filter"
import FillterComponent from "@/components/pages/FillterComponent"


export const optionsIndex = [
    { name: '所属商名称', value: 'affiliatedEnterprises' },
];
export const optionsDetail = [
    { name: '车牌号', value: 'licensePlateNumber' },
    { name: '用户ID', value: 'userId' },
    { name: '用户昵称', value: 'userName' },
    { name: '电话号码', value: 'mobile' },
    { name: '车架号', value: 'frameNumber' },
];

export const workStatusIndex = [
    { name: '返点状态', value: '' },
    { name: '已确认', value: 3 },
    { name: '确认中', value: 1 },
];
export const workStatusDetail = [//暂时不用
    { name: '所属商', value: '' },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: this.props.status ? 'licensePlateNumber' : 'affiliatedEnterprises',
        };
    }

    render() {
        const { key, workStatusKey, keyWord, modalVisible } = this.state;
        const { keys, exportTitle, recordMouth: { tableDisplay, list }, status } = this.props;
        const options = status ? optionsDetail : optionsIndex
        const parameter = this.props.status ? "enterpriseId" : "status"
        list.forEach(item => {
            workStatusDetail.push({ name: item.affiliatedEnterprises, value: item.enterpriseId })
        })
        return (
            <div className="filterPageMain">
                {
                    status ? null : <RecordListFilter recordMouth={this.props.recordMouth} />
                }
                {
                    status ?
                        <FillterComponent
                            searchInput={{
                                options,
                                key,
                            }}
                            searchButtons={{ searchCallBack: this.props.query }}
                        />
                        :
                        <FillterComponent
                            searchInput={{
                                options,
                                key,
                            }}
                            searchButtons={{ searchCallBack: this.props.query }}
                            workStatusList={[
                                {
                                    key: parameter,
                                    options: workStatusIndex,
                                    initKey: "",
                                },
                            ]}
                        />
                }
                {
                    status ? <div>
                        <p style={{ padding: "1.5em 10px" }}>车辆返惠详情</p>
                    </div> : null
                }
            </div>
        );
    }
}

export default IndexFilter;
