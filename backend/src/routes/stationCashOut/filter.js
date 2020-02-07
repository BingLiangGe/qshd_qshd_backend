/**
 * Created by C:\Users\admin on 2019/06/10.
 */

import React, { Component } from 'react';
import FillterComponent from "@/components/pages/FillterComponent"
import { columns } from "./table"
import { keyInputChange } from "@/utils/util"
import { Button } from "antd";
import ImportComponent from "../../components/importComponent";
import stationCashOutApi from "../../services/stationCashOut";

const { template, upload } = stationCashOutApi


export const options = [
    { name: '姓名', value: 'name' },
    { name: '站长ID', value: 'stationId' },
    { name: '手机号码', value: 'mobile' },
];

export const workStatus = [
    { name: '状态', value: '' },
    { name: '待处理', value: 1 },
    { name: '已处理', value: 2 },
    { name: '已拒绝', value: 3 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'name',
            importVisible: false
        };
    }

    successBack = (e) => {
        this.onCancel()
    }

    onCancel = (e) => {
        this.setState({ importVisible: false })
        if (this.fillterComponentRef) this.fillterComponentRef.search(1)
    }

    render() {
        const { key, importVisible } = this.state
        const { keys, exportTitle, stationCashOut: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    ref={ ref => this.fillterComponentRef = ref }
                    searchInput={ {
                        options,
                        key,
                        onInputChange: (e, that) => {
                            that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "stationId" }) })
                        }
                    } }
                    searchDateRange={ {} }
                    searchButtons={ {
                        searchCallBack: this.props.query,
                    } }
                    workStatusList={ [
                        {
                            key: "status",
                            options: workStatus,
                            initKey: "",
                        },
                    ] }
                    exportObj={ { columns, exportTitle, tableDisplay, ids: keys } }
                >
                    <div className="flex flex_justify_end">
                        <Button
                            icon="upload"
                            className="opt-but marginR10"
                            onClick={ () => this.setState({ importVisible: true }) }
                        >导入批量同意处理</Button>
                    </div>
                </FillterComponent>

                {
                    importVisible ?
                        <ImportComponent
                            visible={ importVisible }
                            downloadTemlete={ template }
                            importApi={ upload }
                            title="导入批量同意处理"
                            successBack={ this.successBack }
                            onCancel={ this.onCancel }
                        />
                        : null
                }
            </div>
        );
    }
}

export default IndexFilter;
